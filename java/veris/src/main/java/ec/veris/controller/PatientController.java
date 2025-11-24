package ec.veris.controller;

import ec.veris.dto.*;

import ec.veris.dto.PatientRequest;
import ec.veris.dto.PatientUpdateRequest;
import ec.veris.dto.SuccessResponse;
import ec.veris.utils.GenericException;
import ec.veris.service.patientService;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
public class PatientController {

    @Autowired
    patientService patientService;

    @GetMapping("/pacientes")
    public SuccessResponse getAllPatient(
            @RequestHeader(name = "token", required = false) String token,
            @RequestParam(defaultValue = "1") Integer page,
            @RequestParam(defaultValue = "10") Integer perPage,
            @RequestParam(required = false) String tipoFiltro,
            @RequestParam(required = false) String valorFiltro
    ) throws GenericException {

        return patientService.getAllPatients(token, page, perPage, tipoFiltro, valorFiltro);
    }

    @GetMapping("/paciente/{id}")
    public SuccessResponse getById(
            @RequestHeader(name = "token", required = false) String token,
            @PathVariable Long id
    ) throws GenericException {
        return patientService.getPatientById(token, id);
    }

    @PostMapping("/paciente")
    public SuccessResponse save(
            @RequestHeader(name = "token") String token,
            @Valid @RequestBody PatientRequest req
    ) throws GenericException {
        return patientService.savePatient(token, req);
    }

    @PutMapping("/paciente/{id}")
    public SuccessResponse update(
            @RequestHeader(name = "token") String token,
            @PathVariable Long id,
            @RequestBody PatientUpdateRequest req
    ) throws GenericException {
        return patientService.updatePatient(token, id, req);
    }

    @DeleteMapping("/paciente/{id}")
    public SuccessResponse delete(
            @RequestHeader(name = "token") String token,
            @PathVariable Long id
    ) throws GenericException {
        return patientService.deletePatientById(token, id);
    }
}
