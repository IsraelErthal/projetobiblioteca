package com.example.biblioteca.dto.response;

import com.example.biblioteca.enums.SpaceStatus;
import java.time.LocalDateTime;

public record AvailabilityResponse(LocalDateTime startTime, LocalDateTime endTime, SpaceStatus status) {
}
