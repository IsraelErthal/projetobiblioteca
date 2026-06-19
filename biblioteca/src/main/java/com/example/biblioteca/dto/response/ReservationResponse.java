package com.example.biblioteca.dto.response;

import com.example.biblioteca.enums.ReservationStatus;
import com.example.biblioteca.enums.SpaceType;
import java.time.LocalDateTime;

public record ReservationResponse(Long id, Long userId, String userName, String userEmail, String userPhone,
                                  Long spaceId, String spaceName, SpaceType spaceType,
                                  LocalDateTime startTime, LocalDateTime endTime, int peopleCount,
                                  ReservationStatus status, LocalDateTime checkinDeadline,
                                  LocalDateTime checkinTime, boolean recurring, String adminNote) {
}
