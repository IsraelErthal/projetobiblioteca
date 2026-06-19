package com.example.biblioteca.dto.request;

import com.example.biblioteca.enums.Institution;
import com.example.biblioteca.enums.UserType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank String name,
        @Email @NotBlank String email,
        @Pattern(regexp = "\\d{11}") String cpf,
        String phone,
        String company,
        Boolean studentGuardian,
        String address,
        @Size(min = 8) String password,
        @NotNull Institution institution,
        @NotNull UserType type) {
}
