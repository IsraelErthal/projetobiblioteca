package com.example.biblioteca.service;

import com.example.biblioteca.dto.request.RecurringReservationRequest;
import com.example.biblioteca.dto.request.ReservationRequest;
import com.example.biblioteca.dto.response.PagedResponse;
import com.example.biblioteca.dto.response.ReservationResponse;
import com.example.biblioteca.entity.RecurringRule;
import com.example.biblioteca.entity.Reservation;
import com.example.biblioteca.entity.User;
import com.example.biblioteca.enums.RecurringStatus;
import com.example.biblioteca.enums.ReservationStatus;
import com.example.biblioteca.enums.SpaceStatus;
import com.example.biblioteca.enums.SpaceType;
import com.example.biblioteca.exception.BusinessRuleException;
import com.example.biblioteca.exception.ResourceNotFoundException;
import com.example.biblioteca.exception.UnauthorizedException;
import com.example.biblioteca.repository.ComputerRepository;
import com.example.biblioteca.repository.RecurringRuleRepository;
import com.example.biblioteca.repository.ReservationRepository;
import com.example.biblioteca.repository.RoomRepository;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.EnumSet;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ReservationService {
    private static final EnumSet<ReservationStatus> ACTIVE = EnumSet.of(
            ReservationStatus.PENDING_APPROVAL, ReservationStatus.CONFIRMED,
            ReservationStatus.AWAITING_CHECKIN, ReservationStatus.CHECKED_IN);

    private final ReservationRepository reservationRepository;
    private final RecurringRuleRepository recurringRuleRepository;
    private final RoomRepository roomRepository;
    private final ComputerRepository computerRepository;
    private final UserService userService;
    private final MapperService mapper;

    @Transactional
    public ReservationResponse create(ReservationRequest request, Authentication authentication) {
        User user = userService.current(authentication);
        validateDuration(request.durationMinutes(), request.spaceType());
        validateCapacity(request.spaceId(), request.spaceType(), request.peopleCount());
        LocalDateTime end = request.startTime().plusMinutes(request.durationMinutes());
        validateSpaceAvailable(request.spaceId(), request.spaceType(), request.startTime(), end);

        boolean requiresApproval = request.durationMinutes() > 120
                || !reservationRepository.findUserOverlaps(user, request.startTime(), end, ACTIVE).isEmpty()
                || sameTypeSimultaneousCount(user, request.spaceType(), request.startTime(), end) >= 1;
        Reservation reservation = buildReservation(user, request.spaceId(), request.spaceType(), request.startTime(), end,
                request.peopleCount(), requiresApproval ? ReservationStatus.PENDING_APPROVAL : ReservationStatus.CONFIRMED, false, null);
        return mapper.toReservation(reservationRepository.save(reservation));
    }

    @Transactional
    public ReservationResponse createRecurring(RecurringReservationRequest request, Authentication authentication) {
        User user = userService.current(authentication);
        validateDuration(request.durationMinutes(), request.spaceType());
        validateCapacity(request.spaceId(), request.spaceType(), request.peopleCount());
        RecurringRule rule = new RecurringRule();
        rule.setUser(user);
        rule.setSpaceId(request.spaceId());
        rule.setSpaceType(request.spaceType());
        rule.setDayOfWeek(request.dayOfWeek());
        rule.setStartTime(request.startTime());
        rule.setDuration(Duration.ofMinutes(request.durationMinutes()));
        rule.setPeopleCount(request.peopleCount());
        rule.setStartDate(request.startDate());
        rule.setEndDate(request.endDate());
        rule.setStatus(RecurringStatus.PENDING_APPROVAL);
        recurringRuleRepository.save(rule);
        Reservation preview = buildReservation(user, request.spaceId(), request.spaceType(), request.startDate().atTime(request.startTime()),
                request.startDate().atTime(request.startTime()).plusMinutes(request.durationMinutes()),
                request.peopleCount(), ReservationStatus.PENDING_APPROVAL, true, rule.getId());
        return mapper.toReservation(reservationRepository.save(preview));
    }

    @Transactional(readOnly = true)
    public List<ReservationResponse> my(Authentication authentication) {
        return reservationRepository.findByUserOrderByStartTimeDesc(userService.current(authentication))
                .stream().map(mapper::toReservation).toList();
    }

    @Transactional(readOnly = true)
    public PagedResponse<ReservationResponse> list(ReservationStatus status, SpaceType spaceType, Pageable pageable) {
        Page<Reservation> page = status != null
                ? reservationRepository.findByStatus(status, pageable)
                : spaceType != null ? reservationRepository.findBySpaceType(spaceType, pageable) : reservationRepository.findAll(pageable);
        return new PagedResponse<>(true, page.map(mapper::toReservation).toList(), page.getNumber(), page.getTotalPages(), page.getTotalElements());
    }

    @Transactional(readOnly = true)
    public ReservationResponse get(Long id) {
        return mapper.toReservation(getEntity(id));
    }

    @Transactional
    public void cancel(Long id, Authentication authentication, boolean admin) {
        Reservation reservation = getEntity(id);
        if (!admin && !reservation.getUser().getEmail().equals(authentication.getName())) {
            throw new UnauthorizedException("Reserva pertence a outro usuario.");
        }
        reservation.setStatus(ReservationStatus.CANCELLED_USER);
    }

    @Transactional
    public ReservationResponse approve(Long id) {
        Reservation reservation = getEntity(id);
        reservation.setStatus(ReservationStatus.CONFIRMED);
        return mapper.toReservation(reservation);
    }

    @Transactional
    public ReservationResponse reject(Long id, String note) {
        Reservation reservation = getEntity(id);
        reservation.setStatus(ReservationStatus.REJECTED);
        reservation.setAdminNote(note);
        return mapper.toReservation(reservation);
    }

    @Transactional(readOnly = true)
    public List<ReservationResponse> pending() {
        return reservationRepository.findByStatus(ReservationStatus.PENDING_APPROVAL)
                .stream().map(mapper::toReservation).toList();
    }

    Reservation getEntity(Long id) {
        return reservationRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Reserva nao encontrada."));
    }

    private Reservation buildReservation(User user, Long spaceId, SpaceType type, LocalDateTime start, LocalDateTime end,
                                         int peopleCount, ReservationStatus status, boolean recurring, Long recurringRuleId) {
        Reservation reservation = new Reservation();
        reservation.setUser(user);
        reservation.setSpaceId(spaceId);
        reservation.setSpaceType(type);
        reservation.setStartTime(start);
        reservation.setEndTime(end);
        reservation.setPeopleCount(peopleCount);
        reservation.setStatus(status);
        reservation.setCheckinDeadline(start.plusMinutes(10));
        reservation.setRecurring(recurring);
        reservation.setRecurringRuleId(recurringRuleId);
        reservation.setAtivo(true);
        return reservation;
    }

    private void validateDuration(int minutes, SpaceType type) {
        boolean ok = minutes == 20 || minutes == 40 || (minutes >= 60 && minutes % 60 == 0);
        if (type == SpaceType.ROOM && !ok) {
            throw new BusinessRuleException("Duracao invalida para sala.");
        }
        if (minutes <= 0) {
            throw new BusinessRuleException("Duracao invalida.");
        }
    }

    private void validateCapacity(Long spaceId, SpaceType type, int peopleCount) {
        if (type == SpaceType.ROOM) {
            var room = roomRepository.findById(spaceId).orElseThrow(() -> new ResourceNotFoundException("Sala nao encontrada."));
            if (room.getStatus() == SpaceStatus.UNAVAILABLE || peopleCount > Math.min(5, room.getCapacity())) {
                throw new BusinessRuleException("Lotacao da sala excedida ou sala indisponivel.");
            }
        } else {
            var computer = computerRepository.findById(spaceId).orElseThrow(() -> new ResourceNotFoundException("Computador nao encontrado."));
            if (computer.getStatus() == SpaceStatus.UNAVAILABLE || peopleCount > 2) {
                throw new BusinessRuleException("Lotacao do computador excedida ou computador indisponivel.");
            }
        }
    }

    private void validateSpaceAvailable(Long spaceId, SpaceType type, LocalDateTime start, LocalDateTime end) {
        if (!reservationRepository.findOverlaps(spaceId, type, start, end, ACTIVE).isEmpty()) {
            throw new BusinessRuleException("Espaco ja reservado neste horario.");
        }
    }

    private long sameTypeSimultaneousCount(User user, SpaceType type, LocalDateTime start, LocalDateTime end) {
        return reservationRepository.findUserOverlaps(user, start, end, ACTIVE).stream()
                .filter(reservation -> reservation.getSpaceType() == type)
                .count();
    }
}