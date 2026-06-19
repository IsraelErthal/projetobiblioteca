package com.example.biblioteca.controller;

import com.example.biblioteca.dto.request.RecurringReservationRequest;
import com.example.biblioteca.dto.request.RejectRequest;
import com.example.biblioteca.dto.request.ReservationRequest;
import com.example.biblioteca.dto.response.ApiResponse;
import com.example.biblioteca.dto.response.PagedResponse;
import com.example.biblioteca.dto.response.ReservationResponse;
import com.example.biblioteca.enums.ReservationStatus;
import com.example.biblioteca.enums.SpaceType;
import com.example.biblioteca.service.CheckinService;
import com.example.biblioteca.service.ReservationService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class ReservationController {
    private final ReservationService reservationService;
    private final CheckinService checkinService;

    @GetMapping("/api/reservations/my")
    public ApiResponse<List<ReservationResponse>> my(Authentication authentication) {
        return ApiResponse.ok(reservationService.my(authentication), "Reservas carregadas.");
    }

    @GetMapping("/api/reservations")
    public PagedResponse<ReservationResponse> list(@RequestParam(required = false) ReservationStatus status,
                                                   @RequestParam(required = false) SpaceType spaceType,
                                                   Pageable pageable) {
        return reservationService.list(status, spaceType, pageable);
    }

    @GetMapping("/api/reservations/{id}")
    public ApiResponse<ReservationResponse> get(@PathVariable Long id) {
        return ApiResponse.ok(reservationService.get(id), "Reserva carregada.");
    }

    @PostMapping("/api/reservations")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ReservationResponse> create(@RequestBody @Valid ReservationRequest request, Authentication authentication) {
        return ApiResponse.ok(reservationService.create(request, authentication), "Reserva criada.");
    }

    @PostMapping("/api/reservations/recurring")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ReservationResponse> recurring(@RequestBody @Valid RecurringReservationRequest request, Authentication authentication) {
        return ApiResponse.ok(reservationService.createRecurring(request, authentication), "Reserva recorrente enviada para aprovacao.");
    }

    @PostMapping("/api/reservations/{id}/checkin")
    public ApiResponse<ReservationResponse> checkin(@PathVariable Long id) {
        return ApiResponse.ok(checkinService.checkin(id), "Check-in realizado.");
    }

    @DeleteMapping("/api/reservations/{id}")
    public ApiResponse<Void> cancel(@PathVariable Long id, Authentication authentication) {
        boolean admin = authentication.getAuthorities().stream().map(GrantedAuthority::getAuthority).anyMatch("ROLE_ADMIN"::equals);
        reservationService.cancel(id, authentication, admin);
        return ApiResponse.ok(null, "Reserva cancelada.");
    }

    @GetMapping("/api/approvals/pending")
    public ApiResponse<List<ReservationResponse>> pending() {
        return ApiResponse.ok(reservationService.pending(), "Pendencias carregadas.");
    }

    @PostMapping("/api/approvals/{id}/approve")
    public ApiResponse<ReservationResponse> approve(@PathVariable Long id) {
        return ApiResponse.ok(reservationService.approve(id), "Reserva aprovada.");
    }

    @PostMapping("/api/approvals/{id}/reject")
    public ApiResponse<ReservationResponse> reject(@PathVariable Long id, @RequestBody(required = false) RejectRequest request) {
        return ApiResponse.ok(reservationService.reject(id, request == null ? null : request.adminNote()), "Reserva rejeitada.");
    }
}
