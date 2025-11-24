package ec.veris.service.impl;

import ec.veris.utils.EmailValidator;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.Optional;
import ec.veris.dto.PatientRequest;
import ec.veris.dto.PatientUpdateRequest;
import ec.veris.dto.SuccessResponse;
import ec.veris.models.Patient;
import ec.veris.models.TypeIdentity;
import ec.veris.repository.PatientRepository;
import ec.veris.repository.TypeIdentityRepository;
import ec.veris.service.patientService;
import ec.veris.utils.GenericException;
import ec.veris.utils.JwtHelper;
import ec.veris.utils.PatientSpecification;

@Service
public class patientImpl implements patientService {

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private TypeIdentityRepository tipoIdentificacionRepository;


    @Override
    public SuccessResponse getAllPatients(String token, Integer page, Integer perPage, String tipoFiltro, String valorFiltro) throws GenericException {
        if (token == null) {
            throw new GenericException("Las credenciales no son válidas", 401);
        }

        JwtHelper.validateJwtExpiration(token);

        Pageable pageable = PageRequest.of(page - 1, perPage, Sort.by("idPaciente").descending());

        var specs = PatientSpecification.filter(tipoFiltro, valorFiltro);

        Page<Patient> result = patientRepository.findAll(specs, pageable);

        return new SuccessResponse(0,"Pacientes obtenidos correctamente", result);
    }

    @Override
    public SuccessResponse getPatientById(String token, Long id) throws GenericException {
        if (token == null) throw new GenericException("Las credenciales no son válidas", 401);

        JwtHelper.validateJwtExpiration(token);

        Optional<Patient> patient = patientRepository.findById(id);

        if (patient.isEmpty()) {
            throw new GenericException("Paciente no encontrado", 404);
        }

        return new SuccessResponse(0,"Paciente encontrado correctamente", patient.get());
    }

    @Override
    public SuccessResponse savePatient(String token, PatientRequest req) throws GenericException {
        var user = JwtHelper.validateJwtExpiration(token);

        TypeIdentity tipo = tipoIdentificacionRepository
                .findById(req.getCod_type_identification())
                .orElseThrow(() -> new GenericException("El tipo de identificación no existe", 400));

        boolean valid_email = EmailValidator.isValid(req.getEmail());

        if (!valid_email) {
            throw new GenericException("El email no es válido", 400);
        }

        Patient p = new Patient();
        p.setCodigoTipoIdentificacion(req.getCod_type_identification());
        p.setNumeroIdentificacion(req.getIdentification());
        p.setPrimerNombre(req.getFirst_name());
        p.setSegundoNombre(req.getSecond_name());
        p.setPrimerApellido(req.getFirst_surname());
        p.setSegundoApellido(req.getSecond_surname());
        p.setNombreCompleto(req.getFirst_name() + " " + req.getFirst_surname());
        p.setEmail(req.getEmail());
        p.setUsuarioIngreso((String) user.get("user"));
        p.setUsuarioModificacion((String) user.get("user"));
        p.setFechaIngreso(new Date());
        p.setFechaModificacion(new Date());
        p.setEstado("A");

        patientRepository.save(p);

        return new SuccessResponse(0,"Paciente creado correctamente", p);
    }

    @Override
    public SuccessResponse updatePatient(String token, Long id, PatientUpdateRequest req) throws GenericException {
        var user = JwtHelper.validateJwtExpiration(token);

        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new GenericException("Paciente no encontrado", 404));

        boolean valid_email = EmailValidator.isValid(req.getEmail());

        if (!valid_email) {
            throw new GenericException("El email no es válido", 400);
        }

        patient.setPrimerNombre(req.getFirst_name());
        patient.setSegundoNombre(req.getSecond_name());
        patient.setPrimerApellido(req.getFirst_surname());
        patient.setSegundoApellido(req.getSecond_surname());
        patient.setNombreCompleto(req.getFirst_name() + " " + req.getFirst_surname());
        patient.setEmail(req.getEmail());
        patient.setUsuarioModificacion((String) user.get("user"));
        patient.setFechaModificacion(new Date());

        patientRepository.save(patient);

        return new SuccessResponse(0,"Paciente actualizado correctamente", null);
    }

    @Override
    public SuccessResponse deletePatientById(String token, Long id) throws GenericException {
        var user = JwtHelper.validateJwtExpiration(token);

        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new GenericException("Paciente no encontrado", 404));

        patient.setEstado("I");
        patient.setUsuarioModificacion((String) user.get("user"));
        patient.setFechaModificacion(new Date());

        patientRepository.save(patient);

        return new SuccessResponse(0,"Paciente inactivado correctamente", null);
    }
}
