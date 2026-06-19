package com.example.biblioteca.entity;

import com.example.biblioteca.enums.SpaceStatus;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "rooms")
@EqualsAndHashCode(callSuper = true)
public class Room extends BaseEntity {
    @Column(nullable = false, unique = true, length = 120)
    private String name;

    @Min(1)
    @Max(5)
    @Column(nullable = false)
    private int capacity;

    @Column(length = 500)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private SpaceStatus status = SpaceStatus.AVAILABLE;
}
