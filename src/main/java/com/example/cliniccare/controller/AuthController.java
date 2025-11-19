package com.example.cliniccare.controller;

import com.example.cliniccare.dto.auth.LoginRequest;
import com.example.cliniccare.dto.auth.LoginResponse;
import com.example.cliniccare.dto.auth.RegisterRequest;
import com.example.cliniccare.entity.User;
import com.example.cliniccare.service.AuthService;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public User register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }
}
