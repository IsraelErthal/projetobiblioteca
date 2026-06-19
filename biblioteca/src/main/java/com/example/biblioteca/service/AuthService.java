package com.example.biblioteca.service;

import com.example.biblioteca.dto.request.LoginRequest;
import com.example.biblioteca.dto.request.RegisterRequest;
import com.example.biblioteca.dto.response.AuthResponse;
import com.example.biblioteca.dto.response.UserResponse;
import com.example.biblioteca.entity.User;
import com.example.biblioteca.enums.UserRole;
import com.example.biblioteca.enums.UserType;
import com.example.biblioteca.exception.BusinessRuleException;
import com.example.biblioteca.exception.UnauthorizedException;
import com.example.biblioteca.repository.UserRepository;
import com.example.biblioteca.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final MapperService mapper;

    @Transactional
    public UserResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new BusinessRuleException("E-mail ja cadastrado.");
        }
        if (userRepository.existsByCpf(request.cpf())) {
            throw new BusinessRuleException("CPF ja cadastrado.");
        }
        if (request.type() == UserType.OUTRO && (request.address() == null || request.address().trim().length() < 5)) {
            throw new BusinessRuleException("Endereco obrigatorio para usuarios do tipo OUTRO.");
        }
        User user = new User();
        user.setName(request.name());
        user.setEmail(request.email());
        user.setCpf(request.cpf());
        user.setPhone(request.phone());
        user.setCompany(request.company());
        user.setStudentGuardian(Boolean.TRUE.equals(request.studentGuardian()));
        user.setAddress(request.address());
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setInstitution(request.institution());
        user.setType(request.type());
        user.setRole(UserRole.USER);
        user.setAtivo(true);
        return mapper.toUser(userRepository.save(user));
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new UnauthorizedException("Credenciais invalidas."));
        boolean bcryptPassword = user.getPasswordHash() != null && user.getPasswordHash().startsWith("$2");
        boolean validPassword = bcryptPassword
                ? passwordEncoder.matches(request.password(), user.getPasswordHash())
                : request.password().equals(user.getPasswordHash());
        if (!user.isAtivo() || !validPassword) {
            throw new UnauthorizedException("Credenciais invalidas.");
        }
        String token = jwtTokenProvider.generateToken(user.getEmail(), user.getRole().name());
        return new AuthResponse(token, mapper.toUser(user));
    }
}
