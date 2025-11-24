package ec.veris.controller;

import ec.veris.dto.LoginRequest;
import ec.veris.dto.SuccessResponse;
import ec.veris.service.loginService;
import ec.veris.utils.GenericException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class LoginController {

    @Autowired
    loginService loginService;

    @PostMapping("/login")
    public SuccessResponse login(@RequestBody LoginRequest request) throws GenericException {

        if (request.getUser() == null || request.getUser().isEmpty()) {
            throw new GenericException("El campo 'user' es obligatorio", 400);
        }

        if (request.getPassword() == null || request.getPassword().isEmpty()) {
            throw new GenericException("El campo 'password' es obligatorio", 400);
        }

        if (!request.getUser().equals("VERIS") || !request.getPassword().equals("PRUEBAS123")) {
            throw new GenericException("Credenciales incorrectas", 401);
        }

        String token = loginService.generateToken(request.getUser());

        return new SuccessResponse(
                0,
                "Login correcto",
                new java.util.HashMap<String, Object>() {{
                    put("token", token);
                }}
        );
    }
}
