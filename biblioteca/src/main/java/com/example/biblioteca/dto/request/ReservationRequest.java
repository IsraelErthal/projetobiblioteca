package com.example.biblioteca.dto.request;

import com.example.biblioteca.enums.SpaceType;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

public record ReservationRequest(
        @NotNull Long spaceId,
        @NotNull SpaceType spaceType,
        @Future @NotNull LocalDateTime startTime,
        @NotNull Integer durationMinutes,
        @Min(1) int peopleCount) {
}
