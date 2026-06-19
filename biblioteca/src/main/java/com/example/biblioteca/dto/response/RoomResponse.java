package com.example.biblioteca.dto.response;

import com.example.biblioteca.enums.SpaceStatus;

public record RoomResponse(Long id, String name, int capacity, String description, SpaceStatus status) {
}
