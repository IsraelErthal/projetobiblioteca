package com.example.biblioteca.service;

import com.example.biblioteca.dto.request.ComputerRequest;
import com.example.biblioteca.dto.response.ComputerResponse;
import com.example.biblioteca.entity.Computer;
import com.example.biblioteca.enums.SpaceStatus;
import com.example.biblioteca.exception.ResourceNotFoundException;
import com.example.biblioteca.repository.ComputerRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ComputerService {
    private final ComputerRepository repository;
    private final MapperService mapper;

    public List<ComputerResponse> list() {
        return repository.findAll().stream().map(mapper::toComputer).toList();
    }

    public Computer getEntity(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Computador nao encontrado."));
    }

    public ComputerResponse get(Long id) {
        return mapper.toComputer(getEntity(id));
    }

    @Transactional
    public ComputerResponse create(ComputerRequest request) {
        Computer computer = new Computer(request.identifier(), request.location(),
                request.status() == null ? SpaceStatus.AVAILABLE : request.status());
        computer.setAtivo(true);
        return mapper.toComputer(repository.save(computer));
    }

    @Transactional
    public ComputerResponse update(Long id, ComputerRequest request) {
        Computer computer = getEntity(id);
        computer.setIdentifier(request.identifier());
        computer.setLocation(request.location());
        computer.setStatus(request.status() == null ? computer.getStatus() : request.status());
        return mapper.toComputer(computer);
    }

    @Transactional
    public void delete(Long id) {
        getEntity(id).setAtivo(false);
    }
}
