package com.collegenetwork.controller;

import com.collegenetwork.dto.Dtos.*;
import com.collegenetwork.model.Connection;
import com.collegenetwork.model.User;
import com.collegenetwork.repository.ConnectionRepository;
import com.collegenetwork.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/connections")
public class ConnectionsController {

    private final ConnectionRepository connectionRepository;
    private final UserRepository userRepository;

    public ConnectionsController(ConnectionRepository connectionRepository, UserRepository userRepository) {
        this.connectionRepository = connectionRepository;
        this.userRepository = userRepository;
    }

    @PostMapping("/request")
    public ResponseEntity<?> sendRequest(@RequestBody ConnectionRequest req,
                                         @AuthenticationPrincipal User currentUser) {
        UUID toUserId = req.toUserId;
        if (currentUser.getId().equals(toUserId))
            return ResponseEntity.badRequest().body(Map.of("error", "Cannot connect with yourself"));

        if (connectionRepository.findBetweenUsers(currentUser.getId(), toUserId).isPresent())
            return ResponseEntity.badRequest().body(Map.of("error", "Already connected"));

        User receiver = userRepository.findById(toUserId).orElseThrow();
        Connection connection = Connection.builder()
                .sender(currentUser).receiver(receiver).status(Connection.Status.ACCEPTED).build();
        connectionRepository.save(connection);
        return ResponseEntity.status(201).body(Map.of("success", true, "status", "ACCEPTED"));
    }

    @GetMapping("/{userId}")
    public List<UserDto> getConnections(@PathVariable UUID userId) {
        return connectionRepository.findAcceptedConnectionsByUserId(userId).stream()
                .map(c -> c.getSender().getId().equals(userId) ? c.getReceiver() : c.getSender())
                .map(AuthController::toDto)
                .toList();
    }
}
