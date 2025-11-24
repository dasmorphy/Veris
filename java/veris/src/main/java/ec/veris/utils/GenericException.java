package ec.veris.utils;

import lombok.Getter;

@Getter
public class GenericException extends RuntimeException {

    private final int code;
    private final boolean success;
    private final Object errorData;

    public GenericException(String message, int code) {
        super(message);
        this.code = code;
        this.success = false;
        this.errorData = null;
    }

    public GenericException(String message, int code, Object errorData) {
        super(message);
        this.code = code;
        this.success = false;
        this.errorData = errorData;
    }
}
