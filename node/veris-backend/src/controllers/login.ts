import jwt from "jsonwebtoken";
import { HttpError } from "../errors/HttpError";
import { SuccessResponse } from "../responses/succes.response";

const JWT_SECRET = "supersecreto";

class LoginController {
    constructor() { }

    async login(req: any, res: any, next: any) {
        try {
            const { user, password } = req.body;

            if (!user) throw new HttpError(400, "El campo 'user' es obligatorio");
            if (!password) throw new HttpError(400, "El campo 'password' es obligatorio");

            if (user !== "VERIS" || password !== "PRUEBAS123") {
                throw new HttpError(400, "Credenciales incorrectas");
            }

            const token = jwt.sign(
                {
                    user: user,
                },
                JWT_SECRET,
                { expiresIn: "10m" }
            );

            return res.json(new SuccessResponse("Login correcto", 
            {
                token
            }));
            

        } catch (err) {
            next(err);
        }
    }
}

export default new LoginController();
