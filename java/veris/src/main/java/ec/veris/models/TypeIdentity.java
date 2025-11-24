package ec.veris.models;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;
import lombok.ToString;

import java.util.List;

@Data
@Entity
@Table(name = "DAF_TIPOS_IDENTIFICACION")
public class TypeIdentity {

    @Id
    @Column(name = "CODIGO_TIPO_IDENTIFICACION", length = 10)
    private String codigo;

    @Column(name = "NOMBRE_TIPO_IDENTIFICACION", length = 100, nullable = false)
    private String nombre;

    @Column(name = "ESTADO", length = 1, nullable = false)
    private String estado = "A";

//    @OneToMany(mappedBy = "tipoIdentificacion")
//    @ToString.Exclude
//    @JsonIgnoreProperties("tipoIdentificacion")
//    private List<Patient> pacientes;
}
