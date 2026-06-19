package com.example.biblioteca.dto.request;

import com.example.biblioteca.enums.SpaceStatus;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record RoomRequest(@NotBlank String name, @Min(1) @Max(5) int capacity, String description, SpaceStatus status) {
}
