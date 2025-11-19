package com.example.cliniccare.dto.appointment;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class AppointmentResponse {

    private Long id;
    private Long patientId;
    private Long doctorId;
    private String appointmentDateTime;
    private String status;
    private String reason;
}
