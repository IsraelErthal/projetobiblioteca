package com.example.biblioteca.dto.request;

import com.example.biblioteca.enums.SpaceStatus;
import jakarta.validation.constraints.NotBlank;

public record ComputerRequest(@NotBlank String identifier, @NotBlank String location, SpaceStatus status) {
}
