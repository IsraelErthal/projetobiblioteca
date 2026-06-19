package com.example.biblioteca.service;

import com.example.biblioteca.dto.response.ReportResponse;
import com.example.biblioteca.enums.ReservationStatus;
import com.example.biblioteca.enums.SpaceType;
import com.example.biblioteca.repository.ReservationRepository;
import com.example.biblioteca.repository.UserRepository;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.EnumSet;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ReportService {
    private static final EnumSet<ReservationStatus> REPORT_STATUSES = EnumSet.of(
            ReservationStatus.CONFIRMED, ReservationStatus.AWAITING_CHECKIN, ReservationStatus.CHECKED_IN,
            ReservationStatus.COMPLETED);

    private final ReservationRepository reservationRepository;
    private final UserRepository userRepository;

    public List<ReportResponse> usage(LocalDate start, LocalDate end, SpaceType spaceType) {
        LocalDate startDate = start == null ? LocalDate.now().minusDays(7) : start;
        LocalDate endDate = end == null ? LocalDate.now() : end;
        LocalDateTime startTime = startDate.atStartOfDay();
        LocalDateTime endTime = endDate.plusDays(1).atStartOfDay();
        long total = reservationRepository.countInPeriod(startTime, endTime, spaceType, REPORT_STATUSES);
        return List.of(new ReportResponse(spaceType == null ? "Todos" : spaceType.name(), total, total == 0 ? 0 : 100));
    }

    public List<ReportResponse> users() {
        long total = userRepository.count();
        long week = userRepository.countByCreatedAtAfter(LocalDateTime.now().minusDays(7));
        return List.of(
                new ReportResponse("Usuarios", total, 100),
                new ReportResponse("Novos esta semana", week, total == 0 ? 0 : Math.round((week * 100.0) / total))
        );
    }

    public List<ReportResponse> noshow(LocalDate start, LocalDate end) {
        long total = reservationRepository.countByStatus(ReservationStatus.CANCELLED_AUTO);
        return List.of(new ReportResponse("No-show", total, total == 0 ? 0 : 100));
    }

    public String csv(String type, LocalDate start, LocalDate end) {
        List<ReportResponse> rows = "users".equalsIgnoreCase(type) ? users() : usage(start, end, null);
        StringBuilder builder = new StringBuilder("label,total,percentage\n");
        rows.forEach(row -> builder.append(row.label()).append(',').append(row.total()).append(',').append(row.percentage()).append('\n'));
        return builder.toString();
    }
}
