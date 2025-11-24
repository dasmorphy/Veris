package ec.veris.service.impl;

import java.security.Key;
import java.util.Date;
import ec.veris.service.loginService;
import ec.veris.utils.GenericException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

@Service
public class loginImpl implements loginService {
    private static final Key KEY = Keys.hmacShaKeyFor(
            "ESTE_ES_UN_SECRETO_DE_MAS_DE_32_BYTES_PARA_HS256_1234".getBytes()
    );
    @Override
    public String generateToken(String user) throws GenericException {
        return Jwts.builder()
                .setSubject(user)
                .claim("user", user)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + (10 * 60 * 1000))) // 10 minutos
                .signWith(KEY)
                .compact();
    }
}
