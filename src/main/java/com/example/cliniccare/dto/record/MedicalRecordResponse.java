package com.example.cliniccare.dto.record;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class MedicalRecordResponse {

    private String id;
    private Long appointmentId;
    private Long patientId;
    private Long doctorId;
    private String visitDate;
    private String symptoms;
    private String diagnosis;
    private String notes;
}
