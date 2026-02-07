package com.yogacenter.controller;

import com.yogacenter.config.JwtUtil;
import com.yogacenter.dto.AuthRequest;
import com.yogacenter.dto.AuthResponse;
import com.yogacenter.model.User;
import com.yogacenter.repository.UserRepository;
import com.yogacenter.service.AuditLogService;
import com.yogacenter.service.CustomUserDetailsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private CustomUserDetailsService userDetailsService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AuditLogService auditLogService;

    @PostMapping("/login")
    public ResponseEntity<?> createAuthenticationToken(@RequestBody AuthRequest authRequest) throws Exception {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authRequest.getUsername(), authRequest.getPassword())
            );
        } catch (BadCredentialsException e) {
            auditLogService.log("LOGIN_FAILED", authRequest.getUsername(), "Incorrect credentials");
            return ResponseEntity.status(401).body("Incorrect username or password");
        }

        final UserDetails userDetails = userDetailsService.loadUserByUsername(authRequest.getUsername());
        final String jwt = jwtUtil.generateToken(userDetails);
        
        User user = userRepository.findByUsername(authRequest.getUsername()).get();

        auditLogService.log("LOGIN_SUCCESS", user.getUsername(), "Successful login");

        return ResponseEntity.ok(new AuthResponse(jwt, user.getUsername(), user.getRole()));
    }
}
