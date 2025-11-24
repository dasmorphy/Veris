package ec.veris.utils;

import ec.veris.models.Patient;
import org.springframework.data.jpa.domain.Specification;

public class PatientSpecification {

    public static Specification<Patient> filter(String tipo, String valor) {

        return (root, query, cb) -> {
            if (tipo == null || valor == null) {
                return cb.conjunction();
            }

            switch (tipo) {
                case "numero_identificacion":
                    return cb.equal(root.get("numeroIdentificacion"), valor);

                case "nombre_completo":
                    return cb.like(root.get("nombreCompleto"), "%" + valor + "%");

                case "email":
                    return cb.like(root.get("email"), "%" + valor + "%");

                case "estado":
                    return cb.equal(root.get("estado"), valor);

                default:
                    return cb.conjunction();
            }
        };
    }
}
