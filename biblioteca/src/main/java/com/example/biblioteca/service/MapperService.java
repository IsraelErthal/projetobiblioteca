package com.example.biblioteca.service;

import com.example.biblioteca.dto.response.ComputerResponse;
import com.example.biblioteca.dto.response.ReservationResponse;
import com.example.biblioteca.dto.response.RoomResponse;
import com.example.biblioteca.dto.response.UserResponse;
import com.example.biblioteca.entity.Computer;
import com.example.biblioteca.entity.Reservation;
import com.example.biblioteca.entity.Room;
import com.example.biblioteca.entity.User;
import com.example.biblioteca.enums.SpaceType;
import jakarta.persistence.EntityNotFoundException;
import com.example.biblioteca.repository.ComputerRepository;
import com.example.biblioteca.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.hibernate.proxy.HibernateProxy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class MapperService {
    private static final Logger log = LoggerFactory.getLogger(MapperService.class);
    private final RoomRepository roomRepository;
    private final ComputerRepository computerRepository;

    public UserResponse toUser(User user) {
        return new UserResponse(user.getId(), user.getName(), user.getEmail(), user.getCpf(), user.getPhone(),
                user.getCompany(), user.isStudentGuardian(), user.getAddress(), user.getInstitution(), user.getType(),
                user.getRole(), user.isAtivo(), user.getCreatedAt());
    }

    public RoomResponse toRoom(Room room) {
        return new RoomResponse(room.getId(), room.getName(), room.getCapacity(), room.getDescription(), room.getStatus());
    }

    public ComputerResponse toComputer(Computer computer) {
        return new ComputerResponse(computer.getId(), computer.getIdentifier(), computer.getLocation(), computer.getStatus());
    }

    public ReservationResponse toReservation(Reservation reservation) {
        User user = reservation.getUser();
        Long userId = user instanceof HibernateProxy proxy
                ? (Long) proxy.getHibernateLazyInitializer().getIdentifier()
                : user.getId();
        String userName = "Usuario removido";
        String userEmail = null;
        String userPhone = null;
        try {
            userName = user.getName();
            userEmail = user.getEmail();
            userPhone = user.getPhone();
        } catch (EntityNotFoundException ex) {
            log.warn("Reserva {} referencia o usuario {} que nao existe mais (dado inconsistente).", reservation.getId(), userId);
        }
        String spaceName = resolveSpaceName(reservation.getSpaceId(), reservation.getSpaceType());
        return new ReservationResponse(reservation.getId(), userId, userName, userEmail, userPhone,
                reservation.getSpaceId(), spaceName, reservation.getSpaceType(), reservation.getStartTime(), reservation.getEndTime(),
                reservation.getPeopleCount(), reservation.getStatus(), reservation.getCheckinDeadline(),
                reservation.getCheckinTime(), reservation.isRecurring(), reservation.getAdminNote());
    }

    private String resolveSpaceName(Long spaceId, SpaceType spaceType) {
        if (spaceType == SpaceType.ROOM) {
            return roomRepository.findById(spaceId).map(Room::getName).orElse("#" + spaceId);
        }
        return computerRepository.findById(spaceId).map(Computer::getIdentifier).orElse("#" + spaceId);
    }
}
