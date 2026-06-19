package com.example.biblioteca.controller;

import com.example.biblioteca.dto.request.ComputerRequest;
import com.example.biblioteca.dto.response.ApiResponse;
import com.example.biblioteca.dto.response.AvailabilityResponse;
import com.example.biblioteca.dto.response.ComputerResponse;
import com.example.biblioteca.enums.SpaceType;
import com.example.biblioteca.service.AvailabilityService;
import com.example.biblioteca.service.ComputerService;
import jakarta.validation.Valid;
import java.time.LocalDate;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/computers")
public class ComputerController {
    private final ComputerService computerService;
    private final AvailabilityService availabilityService;

    @GetMapping
    public ApiResponse<List<ComputerResponse>> list() {
        return ApiResponse.ok(computerService.list(), "Computadores carregados.");
    }

    @GetMapping("/{id}")
    public ApiResponse<ComputerResponse> get(@PathVariable Long id) {
        return ApiResponse.ok(computerService.get(id), "Computador carregado.");
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ComputerResponse> create(@RequestBody @Valid ComputerRequest request) {
        return ApiResponse.ok(computerService.create(request), "Computador criado.");
    }

    @PutMapping("/{id}")
    public ApiResponse<ComputerResponse> update(@PathVariable Long id, @RequestBody @Valid ComputerRequest request) {
        return ApiResponse.ok(computerService.update(id, request), "Computador atualizado.");
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        computerService.delete(id);
        return ApiResponse.ok(null, "Computador removido.");
    }

    @GetMapping("/{id}/availability")
    public ApiResponse<List<AvailabilityResponse>> availability(@PathVariable Long id, @RequestParam LocalDate date) {
        return ApiResponse.ok(availabilityService.availability(id, SpaceType.COMPUTER, date), "Disponibilidade carregada.");
    }
}
