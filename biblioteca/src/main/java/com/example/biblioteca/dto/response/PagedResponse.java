package com.example.biblioteca.dto.response;

import java.util.List;

public record PagedResponse<T>(boolean success, List<T> data, int page, int totalPages, long totalElements) {
}
