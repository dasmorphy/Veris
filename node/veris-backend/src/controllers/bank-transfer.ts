import { HttpError } from "../errors/HttpError";
import { validateJwtExpiration } from "../helpers/authentication";
import { isValidEmail } from "../helpers/validateEmail";
import { Paciente } from "../models/paciente.model";
import { TipoIdentificacion } from "../models/typeIdentity.model";
import { SuccessResponse } from "../responses/succes.response";
import { Like } from "typeorm";

class BanckTransfersController {
  constructor() { }

  async getAllBanckTranfers(req: any, res: any, next: any) {
    try {
      const token = req.headers.token;

      if (!token) {
        throw new HttpError(401, "Las credenciales de autenticación no son válidas");
      }
      validateJwtExpiration(token)
      const data = {
        
      };

      return res.json(
        new SuccessResponse("Trasnferencias bancarias obtenidos correctamente", [
            {
                user: "dmales",
                branch: "Sucursal ficticia virtual",
                price: 123.45,
                created_at: "25/11/2025 10:00",
                issuing_bank: "Banco Test 2",
                observation: "Sin observacion",
                account: "1234556789",
                cod_transfer: "TRX99999999",
                voucher: "0122-1222125-44444",
                service: "Laboratorio"
            },
            {
                user: "VERIS",
                branch: "Sucursal ficticia virtual",
                price: 44.20,
                created_at: "25/11/2025 23:00",
                issuing_bank: "Banco Test 1",
                observation: "Sin observacion",
                account: "098898978778",
                cod_transfer: "TRX4444444",
                voucher: "0122-8988989898-44444",
                service: "Laboratorio"
            },
            {
                user: "dmales",
                branch: "Sucursal ficticia virtual",
                price: 12.00,
                created_at: "25/11/2025 12:00",
                issuing_bank: "Banco Test 4",
                observation: "Sin observacion",
                account: "1234556789",
                cod_transfer: "TRX99999999",
                voucher: "0122-999999-44444",
                service: "Laboratorio"
            },
            {
                user: "dmales",
                branch: "Sucursal ficticia virtual",
                price: 99.99,
                created_at: "25/11/2025 15:00",
                issuing_bank: "Banco Test 3",
                observation: "Sin observacion",
                account: "1234556789",
                cod_transfer: "TRX99999999",
                voucher: "0122-1222125-44444",
                service: "Laboratorio"
            }
        ])
      );

    } catch (err) {
      next(err);
    }
  }
}

export default new BanckTransfersController();
