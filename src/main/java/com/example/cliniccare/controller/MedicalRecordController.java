package com.example.cliniccare.controller;

import com.example.cliniccare.document.MedicalRecord;
import com.example.cliniccare.service.MedicalRecordService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/records")
public class MedicalRecordController {

    private final MedicalRecordService service;

    public MedicalRecordController(MedicalRecordService service) {
        this.service = service;
    }

    @PostMapping
    public MedicalRecord create(@RequestBody MedicalRecord record) {
        return service.create(record);
    }

    @GetMapping("/patient/{patientId}")
    public List<MedicalRecord> getByPatient(@PathVariable Long patientId) {
        return service.getByPatientId(patientId);
    }

    @GetMapping("/appointment/{appointmentId}")
    public List<MedicalRecord> getByAppointment(@PathVariable Long appointmentId) {
        return service.getByAppointmentId(appointmentId);
    }
}
