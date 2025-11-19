package com.example.cliniccare.dto.appointment;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AppointmentRequest {

    private Long patientId;
    private Long doctorId;
    private String appointmentDateTime; // 2025-11-18T10:00
    private String status;              // optional - default SCHEDULED
    private String reason;
}
