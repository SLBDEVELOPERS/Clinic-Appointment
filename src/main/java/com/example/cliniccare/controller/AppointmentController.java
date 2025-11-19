package com.example.cliniccare.controller;

import com.example.cliniccare.entity.Appointment;
import com.example.cliniccare.service.AppointmentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @GetMapping
    public List<Appointment> getAll() {
        return appointmentService.getAll();
    }

    @GetMapping("/{id}")
    public Appointment getById(@PathVariable Long id) {
        return appointmentService.getById(id);
    }

    @PostMapping
    public Appointment create(@RequestParam Long patientId,
                              @RequestParam Long doctorId,
                              @RequestBody Appointment appointment) {
        return appointmentService.create(patientId, doctorId, appointment);
    }

    @PutMapping("/{id}/status")
    public Appointment updateStatus(@PathVariable Long id,
                                    @RequestParam String status) {
        return appointmentService.updateStatus(id, status);
    }
}
