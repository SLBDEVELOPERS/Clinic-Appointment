package com.example.cliniccare.dto.doctor;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DoctorRequest {

    private String fullName;
    private String specialization;
    private String phone;
    private String email;
}
