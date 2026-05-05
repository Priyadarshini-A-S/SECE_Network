package com.collegenetwork.controller;

import com.collegenetwork.dto.Dtos.*;
import com.collegenetwork.model.User;
import com.collegenetwork.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/users")
public class UsersController {

    private final UserRepository userRepository;

    public UsersController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping
    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream().map(AuthController::toDto).toList();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getUserById(@PathVariable UUID id) {
        return userRepository.findById(id)
                .map(u -> ResponseEntity.ok(AuthController.toDto(u)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable UUID id,
                                        @RequestBody UpdateUserRequest req,
                                        @AuthenticationPrincipal User currentUser) {
        if (!currentUser.getId().equals(id))
            return ResponseEntity.status(403).body(java.util.Map.of("error", "Forbidden"));

        return userRepository.findById(id).map(user -> {
            if (req.name != null) user.setName(req.name);
            if (req.bio != null) user.setBio(req.bio);
            if (req.domains != null) user.setDomains(req.domains);
            if (req.skills != null) user.setSkills(req.skills);
            userRepository.save(user);
            return ResponseEntity.ok(AuthController.toDto(user));
        }).orElse(ResponseEntity.notFound().build());
    }
}
