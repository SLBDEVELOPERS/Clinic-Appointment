package com.example.cliniccare.repository.jpa;

import com.example.cliniccare.entity.Appointment;
import com.example.cliniccare.entity.Doctor;
import com.example.cliniccare.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment> findByDoctor(Doctor doctor);

    List<Appointment> findByPatient(Patient patient);
}
