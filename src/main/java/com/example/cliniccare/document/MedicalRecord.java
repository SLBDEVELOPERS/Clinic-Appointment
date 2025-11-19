package com.example.cliniccare.document;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Document(collection = "medical_records")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicalRecord {

    @Id
    private String id;

    private Long appointmentId;
    private Long patientId;
    private Long doctorId;

    private String visitDate;      // ISO string

    private String symptoms;
    private String diagnosis;

    private List<PrescriptionItem> prescription;

    private String notes;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PrescriptionItem {
        private String medicine;
        private String dosage;
        private String frequency;
    }
}
