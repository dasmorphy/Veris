package ec.veris.service;

import ec.veris.utils.GenericException;

public interface loginService {
    public String generateToken(String user) throws GenericException;
}
