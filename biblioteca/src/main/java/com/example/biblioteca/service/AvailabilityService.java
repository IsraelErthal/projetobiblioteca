package com.example.biblioteca.service;

import com.example.biblioteca.dto.response.AvailabilityResponse;
import com.example.biblioteca.enums.ReservationStatus;
import com.example.biblioteca.enums.SpaceStatus;
import com.example.biblioteca.enums.SpaceType;
import com.example.biblioteca.repository.ReservationRepository;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.EnumSet;
import java.util.List;
import java.util.stream.Stream;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AvailabilityService {
    private final ReservationRepository reservationRepository;

    public List<AvailabilityResponse> availability(Long spaceId, SpaceType type, LocalDate date) {
        LocalDateTime dayStart = date.atTime(7, 0);
        LocalDateTime dayEnd = date.atTime(22, 0);
        var blocking = EnumSet.of(ReservationStatus.CONFIRMED, ReservationStatus.PENDING_APPROVAL,
                ReservationStatus.AWAITING_CHECKIN, ReservationStatus.CHECKED_IN);
        return Stream.iterate(dayStart, time -> time.isBefore(dayEnd), time -> time.plusMinutes(20))
                .map(start -> {
                    LocalDateTime end = start.plusMinutes(20);
                    boolean reserved = !reservationRepository.findOverlaps(spaceId, type, start, end, blocking).isEmpty();
                    return new AvailabilityResponse(start, end, reserved ? SpaceStatus.RESERVED : SpaceStatus.AVAILABLE);
                })
                .toList();
    }
}
