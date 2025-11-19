package com.example.cliniccare.repository.jpa;

import com.example.cliniccare.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PatientRepository extends JpaRepository<Patient, Long> {
}
