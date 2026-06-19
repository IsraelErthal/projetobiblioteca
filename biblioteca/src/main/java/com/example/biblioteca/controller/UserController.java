package com.example.biblioteca.controller;

import com.example.biblioteca.dto.response.ApiResponse;
import com.example.biblioteca.dto.response.PagedResponse;
import com.example.biblioteca.dto.response.UserResponse;
import com.example.biblioteca.enums.Institution;
import com.example.biblioteca.enums.UserType;
import com.example.biblioteca.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    @GetMapping("/me")
    public ApiResponse<UserResponse> me(Authentication authentication) {
        return ApiResponse.ok(userService.me(authentication), "Perfil carregado.");
    }

    @GetMapping
    public PagedResponse<UserResponse> list(@RequestParam(required = false) Institution institution,
                                            @RequestParam(required = false) UserType type,
                                            @RequestParam(required = false) String search,
                                            Pageable pageable) {
        return userService.list(institution, type, search, pageable);
    }

    @GetMapping("/{id}")
    public ApiResponse<UserResponse> get(@PathVariable Long id) {
        return ApiResponse.ok(userService.get(id), "Usuario carregado.");
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        userService.deactivate(id);
        return ApiResponse.ok(null, "Usuario desativado.");
    }
}
