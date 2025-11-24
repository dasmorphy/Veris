import jwt from "jsonwebtoken";
import { HttpError } from "../errors/HttpError";

export const validateJwtExpiration = (token: string) => {
    let user_in_session = null;
    try {
        if (!token) {
            throw new HttpError(400, "El token es requerido");
        }
        const decoded: any = jwt.decode(token);

        if (!decoded || !decoded.exp) {
            throw new HttpError(401, "Las credenciales de autenticación no son válidas");
        }

        const now = Math.floor(Date.now() / 1000);

        if (decoded.exp < now) {
            throw new HttpError(401, "Las credenciales de autenticación no son válidas");
        }

        console.log(decoded)
        user_in_session = decoded;
    } catch (error: any) {
        console.error("Error al validar token:", error);
        throw error;
    }

    return user_in_session;
};