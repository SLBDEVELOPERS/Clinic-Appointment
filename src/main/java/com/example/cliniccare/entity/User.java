package com.example.cliniccare.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;   // login name

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;   // plain text for simplicity (NOT for real systems)

    @Column(nullable = false)
    private String role;       // e.g. ADMIN, DOCTOR, RECEPTIONIST

    private String fullName;

    @Column(nullable = false)
    private boolean active = true;
}
