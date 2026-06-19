package com.example.biblioteca.service;

import com.example.biblioteca.dto.request.RoomRequest;
import com.example.biblioteca.dto.response.RoomResponse;
import com.example.biblioteca.entity.Room;
import com.example.biblioteca.enums.SpaceStatus;
import com.example.biblioteca.exception.ResourceNotFoundException;
import com.example.biblioteca.repository.RoomRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class RoomService {
    private final RoomRepository repository;
    private final MapperService mapper;

    public List<RoomResponse> list() {
        return repository.findAll().stream().map(mapper::toRoom).toList();
    }

    public Room getEntity(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Sala nao encontrada."));
    }

    public RoomResponse get(Long id) {
        return mapper.toRoom(getEntity(id));
    }

    @Transactional
    public RoomResponse create(RoomRequest request) {
        Room room = new Room(request.name(), request.capacity(), request.description(),
                request.status() == null ? SpaceStatus.AVAILABLE : request.status());
        room.setAtivo(true);
        return mapper.toRoom(repository.save(room));
    }

    @Transactional
    public RoomResponse update(Long id, RoomRequest request) {
        Room room = getEntity(id);
        room.setName(request.name());
        room.setCapacity(request.capacity());
        room.setDescription(request.description());
        room.setStatus(request.status() == null ? room.getStatus() : request.status());
        return mapper.toRoom(room);
    }

    @Transactional
    public void delete(Long id) {
        getEntity(id).setAtivo(false);
    }
}
