package com.example.cliniccare.service;

import com.example.cliniccare.dto.auth.LoginRequest;
import com.example.cliniccare.dto.auth.LoginResponse;
import com.example.cliniccare.dto.auth.RegisterRequest;
import com.example.cliniccare.entity.User;
import com.example.cliniccare.exception.BadRequestException;
import com.example.cliniccare.exception.ResourceNotFoundException;
import com.example.cliniccare.repository.jpa.UserRepository;
import com.example.cliniccare.security.CustomUserDetails;
import com.example.cliniccare.security.JwtTokenProvider;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final JwtTokenProvider jwtTokenProvider;

    public AuthService(UserRepository userRepository,
                       JwtTokenProvider jwtTokenProvider) {
        this.userRepository = userRepository;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    public User register(RegisterRequest request) {
        userRepository.findByUsername(request.getUsername()).ifPresent(u -> {
            throw new BadRequestException("Username already exists");
        });

        userRepository.findByEmail(request.getEmail()).ifPresent(u -> {
            throw new BadRequestException("Email already exists");
        });

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(request.getPassword())  // plain text for HND only
                .role(request.getRole() == null ? "RECEPTIONIST" : request.getRole())
                .fullName(request.getFullName())
                .active(true)
                .build();

        return userRepository.save(user);
    }

    public LoginResponse login(LoginRequest request) {
        String userOrEmail = request.getUsernameOrEmail();
        String password = request.getPassword();

        User user = userRepository.findByUsernameOrEmail(userOrEmail, userOrEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!user.getPassword().equals(password)) {
            throw new BadRequestException("Invalid password");
        }

        if (!user.isActive()) {
            throw new BadRequestException("User account is inactive");
        }

        // Build UserDetails and generate JWT
        CustomUserDetails userDetails = new CustomUserDetails(user);
        String token = jwtTokenProvider.generateToken(userDetails);

        return new LoginResponse(
                true,
                "Login successful",
                user.getId(),
                user.getUsername(),
                user.getRole(),
                token
        );
    }
}
