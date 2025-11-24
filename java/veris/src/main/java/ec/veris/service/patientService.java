package ec.veris.service;

import ec.veris.dto.PatientRequest;
import ec.veris.dto.PatientUpdateRequest;
import ec.veris.dto.SuccessResponse;
import ec.veris.utils.GenericException;

public interface patientService {
    public SuccessResponse getAllPatients(String token, Integer page, Integer perPage, String tipoFiltro, String valorFiltro) throws GenericException;

    public SuccessResponse getPatientById(String token, Long id) throws GenericException;

    public SuccessResponse savePatient(String token, PatientRequest req) throws GenericException;

    public SuccessResponse updatePatient(String token,Long id,PatientUpdateRequest req) throws GenericException;

    public SuccessResponse deletePatientById(String token, Long id) throws GenericException;
}
