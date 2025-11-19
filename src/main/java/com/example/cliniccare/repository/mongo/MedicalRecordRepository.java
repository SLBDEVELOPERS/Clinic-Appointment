package com.example.cliniccare.repository.mongo;

import com.example.cliniccare.document.MedicalRecord;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface MedicalRecordRepository extends MongoRepository<MedicalRecord, String> {

    List<MedicalRecord> findByPatientId(Long patientId);

    List<MedicalRecord> findByAppointmentId(Long appointmentId);
}
