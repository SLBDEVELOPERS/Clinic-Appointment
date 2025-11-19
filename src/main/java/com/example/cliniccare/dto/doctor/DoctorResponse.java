package com.example.cliniccare.dto.doctor;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class DoctorResponse {

    private Long id;
    private String fullName;
    private String specialization;
    private String phone;
    private String email;
}
