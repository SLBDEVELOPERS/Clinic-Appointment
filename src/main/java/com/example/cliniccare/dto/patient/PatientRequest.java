package com.example.cliniccare.dto.patient;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PatientRequest {

    private String fullName;
    private String dateOfBirth;
    private String gender;
    private String phone;
    private String address;
    private String nic;
}
