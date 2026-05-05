package com.collegenetwork.controller;

import com.collegenetwork.dto.Dtos.*;
import com.collegenetwork.model.User;
import com.collegenetwork.repository.UserRepository;
import com.collegenetwork.security.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        User user = userRepository.findByEmailOrUsername(req.email, req.email)
                .orElse(null);
        if (user == null || !passwordEncoder.matches(req.password, user.getPassword())) {
            return ResponseEntity.status(401).body(java.util.Map.of("error", "Invalid credentials"));
        }
        AuthResponse res = new AuthResponse();
        res.user = toDto(user);
        res.token = jwtUtil.generateToken(user.getId());
        return ResponseEntity.ok(res);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        if (userRepository.existsByEmail(req.email) || userRepository.existsByUsername(req.username)) {
            return ResponseEntity.badRequest().body(java.util.Map.of("error", "Email or username already exists"));
        }
        User user = User.builder()
                .username(req.username)
                .name(req.name)
                .email(req.email)
                .password(passwordEncoder.encode(req.password))
                .bio(req.bio)
                .avatar("https://ui-avatars.com/api/?name=" + req.name.replace(" ", "+") + "&background=random&color=fff")
                .domains(req.domains != null ? req.domains : java.util.List.of())
                .skills(req.skills != null ? req.skills : java.util.List.of())
                .build();
        userRepository.save(user);
        AuthResponse res = new AuthResponse();
        res.user = toDto(user);
        res.token = jwtUtil.generateToken(user.getId());
        return ResponseEntity.status(201).body(res);
    }

    public static UserDto toDto(User u) {
        UserDto dto = new UserDto();
        dto.id = u.getId(); dto.username = u.getUsername(); dto.name = u.getName();
        dto.email = u.getEmail(); dto.bio = u.getBio(); dto.avatar = u.getAvatar();
        dto.domains = u.getDomains(); dto.skills = u.getSkills(); dto.createdAt = u.getCreatedAt();
        return dto;
    }
}
