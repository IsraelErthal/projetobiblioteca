package com.example.biblioteca.controller;

import com.example.biblioteca.dto.request.RoomRequest;
import com.example.biblioteca.dto.response.ApiResponse;
import com.example.biblioteca.dto.response.AvailabilityResponse;
import com.example.biblioteca.dto.response.RoomResponse;
import com.example.biblioteca.enums.SpaceType;
import com.example.biblioteca.service.AvailabilityService;
import com.example.biblioteca.service.RoomService;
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
@RequestMapping("/api/rooms")
public class RoomController {
    private final RoomService roomService;
    private final AvailabilityService availabilityService;

    @GetMapping
    public ApiResponse<List<RoomResponse>> list() {
        return ApiResponse.ok(roomService.list(), "Salas carregadas.");
    }

    @GetMapping("/{id}")
    public ApiResponse<RoomResponse> get(@PathVariable Long id) {
        return ApiResponse.ok(roomService.get(id), "Sala carregada.");
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<RoomResponse> create(@RequestBody @Valid RoomRequest request) {
        return ApiResponse.ok(roomService.create(request), "Sala criada.");
    }

    @PutMapping("/{id}")
    public ApiResponse<RoomResponse> update(@PathVariable Long id, @RequestBody @Valid RoomRequest request) {
        return ApiResponse.ok(roomService.update(id, request), "Sala atualizada.");
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        roomService.delete(id);
        return ApiResponse.ok(null, "Sala removida.");
    }

    @GetMapping("/{id}/availability")
    public ApiResponse<List<AvailabilityResponse>> availability(@PathVariable Long id, @RequestParam LocalDate date) {
        return ApiResponse.ok(availabilityService.availability(id, SpaceType.ROOM, date), "Disponibilidade carregada.");
    }
}
