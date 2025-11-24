package ec.veris.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class PatientRequest {

    @NotBlank(message = "El codigo de identificacion es requerido")
    private String cod_type_identification;

    @NotBlank(message = "La identificacion es requerida")
    private String identification;

    @NotBlank(message = "El primer nombre es requerido")
    private String first_name;

    private String second_name;

    @NotBlank(message = "El primer apellido es requerido")
    private String first_surname;

    private String second_surname;

    @NotBlank(message = "El email es requerido")
    private String email;
}
