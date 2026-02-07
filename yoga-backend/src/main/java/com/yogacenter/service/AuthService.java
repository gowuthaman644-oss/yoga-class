package com.yogacenter.service;

import com.yogacenter.dto.AuthDTO;
import com.yogacenter.model.User;
import com.yogacenter.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public Map<String, Object> login(AuthDTO authDTO) {
        User user = userRepository.findByEmail(authDTO.getUsername())
                .or(() -> userRepository.findByUsername(authDTO.getUsername()))
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(authDTO.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        // In a real app, generate JWT here
        Map<String, Object> response = new HashMap<>();
        response.put("token", "dummy-jwt-token-for-dev"); // Placeholder token
        response.put("username", user.getUsername());
        response.put("role", user.getRole());
        
        return response;
    }

    public User register(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }
}
