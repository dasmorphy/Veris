package ec.veris.models;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;
import lombok.ToString;

@Data
@Entity
@Table(name = "MGM_PACIENTES")
public class Patient {

    @Id
    @Column(name = "ID_PACIENTE")
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "patient_seq")
    @SequenceGenerator(name = "patient_seq", sequenceName = "MGM_SEQ_PACIENT", allocationSize = 1)
    private Long idPaciente;

    @Column(name = "CODIGO_TIPO_IDENTIFICACION", length = 10, nullable = false)
    private String codigoTipoIdentificacion;

    @Column(name = "NUMERO_IDENTIFICACION", length = 13, nullable = false)
    private String numeroIdentificacion;

    @Column(name = "PRIMER_NOMBRE", length = 100, nullable = false)
    private String primerNombre;

    @Column(name = "SEGUNDO_NOMBRE", length = 100)
    private String segundoNombre;

    @Column(name = "PRIMER_APELLIDO", length = 100, nullable = false)
    private String primerApellido;

    @Column(name = "SEGUNDO_APELLIDO", length = 100)
    private String segundoApellido;

    @Column(name = "NOMBRE_COMPLETO", length = 200)
    private String nombreCompleto;

    @Column(name = "EMAIL", length = 200)
    private String email;

    @Column(name = "ESTADO", length = 1, nullable = false)
    private String estado = "A";

    @Column(name = "FECHA_INGRESO")
    @Temporal(TemporalType.TIMESTAMP)
    private java.util.Date fechaIngreso;

    @Column(name = "USUARIO_INGRESO", length = 50)
    private String usuarioIngreso;

    @Column(name = "FECHA_MODIFICACION")
    @Temporal(TemporalType.TIMESTAMP)
    private java.util.Date fechaModificacion;

    @Column(name = "USUARIO_MODIFICACION", length = 50)
    private String usuarioModificacion;

//    @ManyToOne
//    @JoinColumn(name = "CODIGO_TIPO_IDENTIFICACION", insertable = false, updatable = false)
//    @ToString.Exclude
//    @JsonIgnoreProperties("pacientes")
//    private TypeIdentity tipoIdentificacion;
}
