package com.example.biblioteca.scheduler;

import com.example.biblioteca.enums.ReservationStatus;
import com.example.biblioteca.repository.ReservationRepository;
import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@RequiredArgsConstructor
public class ReservationScheduler {
    private final ReservationRepository reservationRepository;

    @Transactional
    @Scheduled(fixedDelay = 60000)
    public void updateCheckinStatus() {
        LocalDateTime now = LocalDateTime.now();
        reservationRepository.findByStartTimeLessThanEqualAndStatus(now.plusMinutes(20), ReservationStatus.CONFIRMED)
                .forEach(reservation -> reservation.setStatus(ReservationStatus.AWAITING_CHECKIN));
        reservationRepository.findByCheckinDeadlineLessThanAndStatus(now, ReservationStatus.AWAITING_CHECKIN)
                .forEach(reservation -> reservation.setStatus(ReservationStatus.CANCELLED_AUTO));
    }
}
