package ec.veris.dto;

import lombok.Data;

@Data
public class PatientUpdateRequest {
    private String first_name;
    private String second_name;
    private String first_surname;
    private String second_surname;
    private String email;
}
