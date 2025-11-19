package com.example.cliniccare.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "patients")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fullName;

    private String dateOfBirth; // keep as String for simplicity (yyyy-MM-dd)

    private String gender;

    private String phone;

    private String address;

    @Column(unique = true)
    private String nic;
}
