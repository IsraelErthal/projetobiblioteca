package com.example.biblioteca.controller;

import com.example.biblioteca.dto.response.ApiResponse;
import com.example.biblioteca.dto.response.ReportResponse;
import com.example.biblioteca.enums.ReservationStatus;
import com.example.biblioteca.enums.SpaceType;
import com.example.biblioteca.service.ReportService;
import com.example.biblioteca.service.ReservationService;
import java.time.LocalDate;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/reports")
public class ReportController {
    private final ReportService reportService;
    private final ReservationService reservationService;

    @GetMapping("/usage")
    public ApiResponse<List<ReportResponse>> usage(@RequestParam(required = false) LocalDate start,
                                                   @RequestParam(required = false) LocalDate end,
                                                   @RequestParam(required = false) SpaceType spaceType) {
        return ApiResponse.ok(reportService.usage(start, end, spaceType), "Uso carregado.");
    }

    @GetMapping("/reservations")
    public Object reservations(@RequestParam(required = false) ReservationStatus status, Pageable pageable) {
        return reservationService.list(status, null, pageable);
    }

    @GetMapping("/users")
    public ApiResponse<List<ReportResponse>> users() {
        return ApiResponse.ok(reportService.users(), "Usuarios carregados.");
    }

    @GetMapping("/noshow")
    public ApiResponse<List<ReportResponse>> noshow(@RequestParam(required = false) LocalDate start,
                                                    @RequestParam(required = false) LocalDate end) {
        return ApiResponse.ok(reportService.noshow(start, end), "No-show carregado.");
    }

    @GetMapping("/export")
    public ResponseEntity<byte[]> export(@RequestParam(defaultValue = "usage") String type,
                                         @RequestParam(required = false) LocalDate start,
                                         @RequestParam(required = false) LocalDate end) {
        byte[] csv = reportService.csv(type, start, end).getBytes(java.nio.charset.StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=relatorio.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csv);
    }
}
