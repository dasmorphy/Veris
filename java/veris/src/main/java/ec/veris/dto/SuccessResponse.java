package ec.veris.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class SuccessResponse {
    private Integer code;
    private String message;
    private Object data;
}
