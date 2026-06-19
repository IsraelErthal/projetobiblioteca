package com.example.biblioteca.service;

import com.example.biblioteca.dto.response.ReservationResponse;
import com.example.biblioteca.enums.ReservationStatus;
import com.example.biblioteca.exception.BusinessRuleException;
import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CheckinService {
    private final ReservationService reservationService;
    private final MapperService mapper;

    @Transactional
    public ReservationResponse checkin(Long id) {
        var reservation = reservationService.getEntity(id);
        if (reservation.getStatus() != ReservationStatus.AWAITING_CHECKIN) {
            throw new BusinessRuleException("Reserva nao esta aguardando check-in.");
        }
        if (LocalDateTime.now().isAfter(reservation.getCheckinDeadline())) {
            reservation.setStatus(ReservationStatus.CANCELLED_AUTO);
            throw new BusinessRuleException("Prazo de check-in expirado.");
        }
        reservation.setStatus(ReservationStatus.CHECKED_IN);
        reservation.setCheckinTime(LocalDateTime.now());
        return mapper.toReservation(reservation);
    }
}
