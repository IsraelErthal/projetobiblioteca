package com.example.biblioteca.service;

import com.example.biblioteca.dto.response.PagedResponse;
import com.example.biblioteca.dto.response.UserResponse;
import com.example.biblioteca.entity.User;
import com.example.biblioteca.enums.Institution;
import com.example.biblioteca.enums.UserType;
import com.example.biblioteca.exception.ResourceNotFoundException;
import com.example.biblioteca.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final MapperService mapper;

    public User current(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResourceNotFoundException("Usuario nao encontrado."));
    }

    public UserResponse me(Authentication authentication) {
        return mapper.toUser(current(authentication));
    }

    public PagedResponse<UserResponse> list(Institution institution, UserType type, String search, Pageable pageable) {
        Page<User> page;
        if (search != null && !search.isBlank()) {
            String term = search.trim();
            page = userRepository.findByAtivoTrueAndNameContainingIgnoreCaseOrAtivoTrueAndCpfContaining(term, term, pageable);
        } else if (institution != null && type != null) {
            page = userRepository.findByInstitutionAndType(institution, type, pageable);
        } else if (institution != null) {
            page = userRepository.findByInstitution(institution, pageable);
        } else if (type != null) {
            page = userRepository.findByType(type, pageable);
        } else {
            page = userRepository.findByAtivoTrue(pageable);
        }
        return new PagedResponse<>(true, page.map(mapper::toUser).toList(), page.getNumber(), page.getTotalPages(), page.getTotalElements());
    }

    public UserResponse get(Long id) {
        return mapper.toUser(userRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Usuario nao encontrado.")));
    }

    @Transactional
    public void deactivate(Long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Usuario nao encontrado."));
        user.setAtivo(false);
    }
}
