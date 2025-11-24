package ec.veris.utils;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingRequestHeaderException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(GenericException.class)
    public ResponseEntity<Map<String, Object>> handleGenericException(GenericException ex) {
        Map<String, Object> response = new HashMap<>();
        response.put("message", ex.getMessage());
        response.put("code", ex.getCode());
        response.put("success", ex.isSuccess());

        if (ex.getErrorData() != null) {
            response.put("errorData", ex.getErrorData());
        }

        HttpStatus httpStatus = HttpStatus.resolve(ex.getCode());
        if (httpStatus == null) {
            httpStatus = HttpStatus.INTERNAL_SERVER_ERROR;
        }

        return ResponseEntity.status(httpStatus).body(response);
    }

    // Manejo para header faltante
    @ExceptionHandler(MissingRequestHeaderException.class)
    public ResponseEntity<Map<String, Object>> handleMissingHeader(MissingRequestHeaderException ex) {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Falta un header requerido");
        response.put("code", 400);
        response.put("success", false);
        response.put("errorData", List.of(ex.getMessage()));

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }

    // Manejo para body faltante o inválido
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<Map<String, Object>> handleMissingBody(HttpMessageNotReadableException ex) {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "El cuerpo de la petición es requerido o inválido");
        response.put("code", 400);
        response.put("success", false);
        response.put("errorData", List.of("Debe enviar un JSON válido en el cuerpo de la petición"));

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }

    // Manejo de validaciones (@Valid)
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidationErrors(MethodArgumentNotValidException ex) {
        List<String> errors = new ArrayList<>();

        for (FieldError error : ex.getBindingResult().getFieldErrors()) {
            errors.add(error.getDefaultMessage());
        }

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Error de validación");
        response.put("code", 400);
        response.put("success", false);
        response.put("errorData", errors);

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }


    // Manejo de otras excepciones no controladas
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleGenericException(Exception ex) {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Error interno del servidor");
        response.put("code", 500);
        response.put("success", false);
        response.put("errorData", List.of(ex.getMessage()));

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
    }
}