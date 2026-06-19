package com.example.biblioteca.dto.response;

import java.util.List;

public record ApiResponse<T>(boolean success, T data, String message, String error, List<String> details) {
    public static <T> ApiResponse<T> ok(T data, String message) {
        return new ApiResponse<>(true, data, message, null, null);
    }

    public static ApiResponse<Void> error(String error, List<String> details) {
        return new ApiResponse<>(false, null, null, error, details);
    }
}
