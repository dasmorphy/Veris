package ec.veris.utils;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;
import java.util.Map;

public class JwtHelper {
    private static final SecretKey KEY = Keys.hmacShaKeyFor(
            "ESTE_ES_UN_SECRETO_DE_MAS_DE_32_BYTES_PARA_HS256_1234".getBytes()
    );

    public static Map<String, Object> validateJwtExpiration(String token) throws GenericException {
        try {
            if (token == null) throw new GenericException("Las credenciales no son válidas", 401);
            Jws<Claims> claims = Jwts.parser()
                    .verifyWith(KEY)
                    .build()
                    .parseSignedClaims(token);

            return Map.of(
                    "user", claims.getPayload().get("user"),
                    "exp", claims.getPayload().getExpiration()
            );

        } catch (ExpiredJwtException e) {
            throw new GenericException("Las credenciales de autenticacion no son validas", 401);
        } catch (MalformedJwtException e) {
            throw new GenericException("Las credenciales de autenticacion no son validas", 401);
        } catch (JwtException e) {
            throw new GenericException("Las credenciales de autenticacion no son validas", 401);
        } catch (Exception e) {
            throw new GenericException("Las credenciales de autenticacion no son validas", 401);
        }
    }
}