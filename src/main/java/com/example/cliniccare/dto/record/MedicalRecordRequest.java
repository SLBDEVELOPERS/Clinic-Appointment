package com.example.cliniccare.dto.record;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MedicalRecordRequest {

    private Long appointmentId;
    private Long patientId;
    private Long doctorId;

    private String visitDate;
    private String symptoms;
    private String diagnosis;
    private String notes;
}
