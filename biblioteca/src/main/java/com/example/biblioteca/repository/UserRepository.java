package com.example.biblioteca.repository;

import com.example.biblioteca.entity.User;
import com.example.biblioteca.enums.Institution;
import com.example.biblioteca.enums.UserType;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface UserRepository extends BaseRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
    boolean existsByCpf(String cpf);
    Page<User> findByInstitutionAndType(Institution institution, UserType type, Pageable pageable);
    Page<User> findByInstitution(Institution institution, Pageable pageable);
    Page<User> findByType(UserType type, Pageable pageable);
    Page<User> findByAtivoTrue(Pageable pageable);
    Page<User> findByAtivoTrueAndNameContainingIgnoreCaseOrAtivoTrueAndCpfContaining(String name, String cpf, Pageable pageable);
    long countByCreatedAtAfter(java.time.LocalDateTime createdAt);
}
