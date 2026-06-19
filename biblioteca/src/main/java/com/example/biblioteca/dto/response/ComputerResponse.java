package com.example.biblioteca.dto.response;

import com.example.biblioteca.enums.SpaceStatus;

public record ComputerResponse(Long id, String identifier, String location, SpaceStatus status) {
}
