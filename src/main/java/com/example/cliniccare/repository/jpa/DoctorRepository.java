package com.example.cliniccare.repository.jpa;

import com.example.cliniccare.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {
}
