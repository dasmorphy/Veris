import { HttpError } from "../errors/HttpError";
import { validateJwtExpiration } from "../helpers/authentication";
import { isValidEmail } from "../helpers/validateEmail";
import { Paciente } from "../models/paciente.model";
import { TipoIdentificacion } from "../models/typeIdentity.model";
import { SuccessResponse } from "../responses/succes.response";
import { Like } from "typeorm";

class PacienteController {
  constructor() { }

  async getAllPatient(req: any, res: any, next: any) {
    try {

      const token = req.headers.token;

      if (!token) {
        throw new HttpError(401, "Las credenciales de autenticación no son válidas");
      }

      validateJwtExpiration(token)
      // Query params
      const {
        page = 1,
        perPage = 10,
        tipoFiltro,
        valorFiltro
      } = req.query;

      const pageNumber = Number(page);
      const perPageNumber = Number(perPage);

      const where: any = {};

      // Filtros dinámicos
      if (tipoFiltro && valorFiltro) {
        switch (tipoFiltro) {
          case "numero_identificacion":
            where.numeroIdentificacion = valorFiltro;
            break;

          case "nombre_completo":
            where.nombreCompleto = Like(`%${valorFiltro}%`);
            break;

          case "email":
            where.email = Like(`%${valorFiltro}%`);
            break;

          case "estado":
            where.estado = valorFiltro;
            break;

          default:
            throw new HttpError(400, "Tipo de filtro no válido");
        }
      }

      // Consulta paginada
      const [data, total] = await Paciente.findAndCount({
        where,
        skip: (pageNumber - 1) * perPageNumber,
        take: perPageNumber,
        order: { idPaciente: "DESC" }
      });

      return res.json(
        new SuccessResponse("Pacientes obtenidos correctamente", {
          page: pageNumber,
          perPage: perPageNumber,
          total,
          pages: Math.ceil(total / perPageNumber),
          data
        })
      );

    } catch (err) {
      next(err);
    }
  }


  async getPatientById(req: any, res: any, next: any) {
    try {

      const token = req.headers.token;

      if (!token) {
        throw new HttpError(401, "Las credenciales de autenticación no son válidas");
      }

      validateJwtExpiration(token)

      const { id } = req.params;

      if (!id) {
        throw new HttpError(400, "Debe enviar un ID de paciente");
      }

      const patient = await Paciente.findOne({ where: { idPaciente: Number(id) } });

      if (!patient) {
        throw new HttpError(404, "Paciente no encontrado");
      }

      return res.json(
        new SuccessResponse("Paciente encontrado correctamente", patient)
      );

    } catch (err) {
      next(err);
    }
  }

  async savePatient(req: any, res: any, next: any) {
    try {
      const token = req.headers.token;

      if (!token) {
        throw new HttpError(401, "Las credenciales de autenticación no son válidas");
      }

      const user_session = validateJwtExpiration(token)
      console.log(user_session)

      const {
        cod_type_identification,
        identification,
        first_name,
        second_name,
        first_surname,
        second_surname,
        email
      } = req.body;

      if (!cod_type_identification) throw new HttpError(400, "El campo 'cod_type_identification' es obligatorio");
      if (!identification) throw new HttpError(400, "El campo 'identification' es obligatorio");
      if (!first_name) throw new HttpError(400, "El campo 'first_name' es obligatorio");
      if (!first_surname) throw new HttpError(400, "El campo 'first_surname' es obligatorio");
      if (!email) throw new HttpError(400, "El campo 'email' es obligatorio");

      if (!isValidEmail(email)) {
        throw new HttpError(400, "El correo electrónico no es válido");
      }


      const tipo = await TipoIdentificacion.findOne({
        where: { codigo: cod_type_identification }
      });

      if (!tipo) throw new HttpError(400, "El tipo de identificación no existe");


      const patient = new Paciente();
      patient.codigoTipoIdentificacion = cod_type_identification;
      patient.numeroIdentificacion = identification;
      patient.primerNombre = first_name;
      patient.segundoNombre = second_name ?? null;
      patient.primerApellido = first_surname;
      patient.segundoApellido = second_surname ?? null;
      patient.nombreCompleto = first_name + ' ' + first_surname;
      patient.email = email;
      patient.usuarioIngreso = user_session.user ?? '';
      patient.usuarioModificacion = user_session.user ?? '';

      await patient.save();

      return res.json(new SuccessResponse("Paciente creado correctamente", patient));
    } catch (err) {
      next(err);
    }
  }

  async updatePatient(req: any, res: any, next: any) {
    try {
      const token = req.headers.token;

      if (!token) {
        throw new HttpError(401, "Las credenciales de autenticación no son válidas");
      }

      const user_session = validateJwtExpiration(token)

      const {
        first_name,
        second_name,
        first_surname,
        second_surname,
        email,
      } = req.body;

      const { id } = req.params;

      if (!id) {
        throw new HttpError(400, "Debe enviar un ID de paciente");
      }

      const patient = await Paciente.findOne({ where: { idPaciente: Number(id) } });

      if (!patient) {
        throw new HttpError(404, "Paciente no encontrado");
      }

      if (!isValidEmail(email)) {
        throw new HttpError(400, "El correo electrónico no es válido");
      }

      patient.primerNombre = first_name;
      patient.primerApellido = first_surname;
      patient.nombreCompleto = first_name + ' ' + first_surname;
      patient.email = email;
      patient.usuarioModificacion = user_session.user ?? '';
      patient.fechaModificacion = new Date();

      if (second_name) {
        patient.segundoNombre = second_name;
      }

      if (second_surname) {
        patient.segundoApellido = second_surname;
      }

      await patient.save();

      return res.json(
        new SuccessResponse("Paciente actualizado correctamente")
      );

    } catch (err) {
      next(err);
    }
  }

  async deletePatient(req: any, res: any, next: any) {
    try {
      const token = req.headers.token;

      if (!token) {
        throw new HttpError(401, "Las credenciales de autenticación no son válidas");
      }

      const user = validateJwtExpiration(token)

      const { id } = req.params;

      if (!id) {
        throw new HttpError(400, "Debe enviar un ID de paciente");
      }

      const patient = await Paciente.findOne({ where: { idPaciente: Number(id) } });

      if (!patient) {
        throw new HttpError(404, "Paciente no encontrado");
      }

      patient.estado = "I";
      patient.usuarioModificacion = user.user;
      await patient.save();

      return res.json(
        new SuccessResponse("Paciente inactivado correctamente")
      );

    } catch (err) {
      next(err);
    }
  }

}

export default new PacienteController();
