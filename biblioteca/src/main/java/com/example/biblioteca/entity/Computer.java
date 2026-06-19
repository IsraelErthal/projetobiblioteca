package com.example.biblioteca.entity;

import com.example.biblioteca.enums.SpaceStatus;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "computers")
@EqualsAndHashCode(callSuper = true)
public class Computer extends BaseEntity {
    @Column(nullable = false, unique = true, length = 80)
    private String identifier;

    @Column(nullable = false, length = 160)
    private String location;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private SpaceStatus status = SpaceStatus.AVAILABLE;
}
