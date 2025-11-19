package com.example.cliniccare.service;

import com.example.cliniccare.document.MedicalRecord;
import com.example.cliniccare.repository.mongo.MedicalRecordRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MedicalRecordService {

    private final MedicalRecordRepository repository;

    public MedicalRecordService(MedicalRecordRepository repository) {
        this.repository = repository;
    }

    public MedicalRecord create(MedicalRecord record) {
        return repository.save(record);
    }

    public List<MedicalRecord> getByPatientId(Long patientId) {
        return repository.findByPatientId(patientId);
    }

    public List<MedicalRecord> getByAppointmentId(Long appointmentId) {
        return repository.findByAppointmentId(appointmentId);
    }
}
