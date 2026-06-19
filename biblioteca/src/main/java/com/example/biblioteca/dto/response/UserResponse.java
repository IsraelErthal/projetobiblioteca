package com.example.biblioteca.dto.response;

import com.example.biblioteca.enums.Institution;
import com.example.biblioteca.enums.UserRole;
import com.example.biblioteca.enums.UserType;
import java.time.LocalDateTime;

public record UserResponse(Long id, String name, String email, String cpf, String phone, String company,
                           boolean studentGuardian, String address, Institution institution, UserType type,
                           UserRole role, boolean active, LocalDateTime createdAt) {
}
