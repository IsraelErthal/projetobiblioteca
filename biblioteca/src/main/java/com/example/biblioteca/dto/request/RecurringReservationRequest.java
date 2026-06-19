package com.example.biblioteca.dto.request;

import com.example.biblioteca.enums.SpaceType;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public record RecurringReservationRequest(
        @NotNull Long spaceId,
        @NotNull SpaceType spaceType,
        @NotEmpty List<DayOfWeek> dayOfWeek,
        @NotNull LocalTime startTime,
        @NotNull Integer durationMinutes,
        @Min(1) int peopleCount,
        @NotNull LocalDate startDate,
        @NotNull LocalDate endDate) {
}
