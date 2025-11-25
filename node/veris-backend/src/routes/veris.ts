import express from 'express';
import pacienteController from '../controllers/paciente';
import loginController from '../controllers/login';
import banckTransfersController from '../controllers/bank-transfer'

const route = express.Router();


route.post('/autenticacion/login',
  /*
    #swagger.tags = ['Login']
    #swagger.summary = 'Autenticar usuario'
  */
  loginController.login
);

route.get('/paciente',
  /*
    #swagger.tags = ['Paciente']
    #swagger.summary = 'Obtener pacientes paginados'
    #swagger.parameters['token'] = { in: 'header', description: 'Token de sesion', required: true }
    #swagger.parameters['page'] = { in: 'query', description: 'Número de página', required: false }
    #swagger.parameters['perPage'] = { in: 'query', description: 'Registros por página', required: false }
    #swagger.parameters['tipoFiltro'] = { 
      in: 'query', 
      description: 'Campo a filtrar', 
      enum: ['numero_identificacion', 'nombre_completo', 'email', 'estado'],
      required: false
    }
    #swagger.parameters['valorFiltro'] = { in: 'query', description: 'Valor a buscar', required: false }
    #swagger.responses[200] = {
      description: 'Respuesta exitosa',
      schema: {
        success: true,
        code: 200,
        message: "Pacientes obtenidos correctamente",
        data: {
          page: 1,
          perPage: 10,
          total: 100,
          pages: 10,
          data: [
            {
              "idPaciente": 14,
              "codigoTipoIdentificacion": "CED",
              "numeroIdentificacion": "12",
              "primerNombre": "Daniel",
              "segundoNombre": null,
              "primerApellido": "Males",
              "segundoApellido": null,
              "nombreCompleto": "Daniel Males",
              "email": "danielmaleswilliams@hotmail.com",
              "estado": "A",
              "fechaIngreso": "2025-11-23",
              "usuarioIngreso": "VERIS",
              "fechaModificacion": "2025-11-23",
              "usuarioModificacion": "VERIS"
            }
          ]
        }
    }
    }
    #swagger.responses[400] = {
      description: 'Error de validación',
      schema: {
        code: 400,
        success: false,
        message: "El campo nombre es requerido",
        errorData: []
      }
    }
    #swagger.responses[401] = {
      description: 'Token inválido o expirado',
      schema: {
        code: 401,
        success: false,
        message: "Las credenciales de autenticación no son válidas",
        errorData: []
      }
    }
    #swagger.responses[500] = {
      description: 'Error inesperado',
      schema: {
        code: 500,
        success: false,
        message: "Ha ocurrido un error inesperado",
        errorData: ["PL/SQL NOT CONFIGURED"]
      }
    }
  */
  pacienteController.getAllPatient
);


route.get('/paciente/:id',
  /*
    #swagger.tags = ['Paciente']
    #swagger.summary = 'Obtener un paciente por su id'
    #swagger.parameters['token'] = { in: 'header', description: 'Token de sesion', required: true }
    #swagger.responses[200] = {
      description: 'Respuesta exitosa',
      schema: {
        code: 200,
        success: true,
        message: "Pacientes obtenidos correctamente",
        "data": {
          "idPaciente": 14,
          "codigoTipoIdentificacion": "CED",
          "numeroIdentificacion": "12",
          "primerNombre": "Daniel",
          "segundoNombre": null,
          "primerApellido": "Males",
          "segundoApellido": null,
          "nombreCompleto": "Daniel Males",
          "email": "danielmaleswilliams@hotmail.com",
          "estado": "A",
          "fechaIngreso": "2025-11-23",
          "usuarioIngreso": "VERIS",
          "fechaModificacion": "2025-11-23",
          "usuarioModificacion": "VERIS"
        }
    }
    }
    #swagger.responses[400] = {
      description: 'Error de validación',
      schema: {
        code: 400,
        success: false,
        message: "El campo nombre es requerido",
        errorData: []
      }
    }
    #swagger.responses[401] = {
      description: 'Token inválido o expirado',
      schema: {
        code: 401,
        success: false,
        message: "Las credenciales de autenticación no son válidas",
        errorData: []
      }
    }
    #swagger.responses[500] = {
      description: 'Error inesperado',
      schema: {
        code: 500,
        success: false,
        message: "Ha ocurrido un error inesperado",
        errorData: ["PL/SQL NOT CONFIGURED"]
      }
    }
  */
  pacienteController.getPatientById
);

route.post('/paciente',
  /*
    #swagger.tags = ['Paciente']
    #swagger.summary = 'Crear paciente'
    #swagger.parameters['token'] = { in: 'header', description: 'Token de sesion', required: true }
    #swagger.responses[200] = {
      description: 'Respuesta exitosa',
      schema: {
        code: 200,
        success: true,
        message: "Pacientes creado correctamente",
        "data": {
          "codigoTipoIdentificacion": "CED",
          "numeroIdentificacion": "12",
          "primerNombre": "Daniel",
          "segundoNombre": null,
          "primerApellido": "Males",
          "segundoApellido": null,
          "nombreCompleto": "Daniel Males",
          "email": "danielmaleswilliams@hotmail.com",
          "estado": "A",
          "usuarioIngreso": "VERIS",
          "usuarioModificacion": "VERIS"
        }
    }
    }
    #swagger.responses[400] = {
      description: 'Error de validación',
      schema: {
        code: 400,
        success: false,
        message: "El campo nombre es requerido",
        errorData: []
      }
    }
    #swagger.responses[401] = {
      description: 'Token inválido o expirado',
      schema: {
        code: 401,
        success: false,
        message: "Las credenciales de autenticación no son válidas",
        errorData: []
      }
    }
    #swagger.responses[500] = {
      description: 'Error inesperado',
      schema: {
        code: 500,
        success: false,
        message: "Ha ocurrido un error inesperado",
        errorData: ["PL/SQL NOT CONFIGURED"]
      }
    }
  */
  pacienteController.savePatient
);

route.put('/paciente/:id',
  /*
    #swagger.tags = ['Paciente']
    #swagger.summary = 'Actualiza un paciente'
    #swagger.parameters['token'] = { in: 'header', description: 'Token de sesion', required: true }
    #swagger.responses[200] = {
      description: 'Respuesta exitosa',
      schema: {
        code: 200,
        success: true,
        message: "Paciente actualizado correctamente"
    }
    }
    #swagger.responses[400] = {
      description: 'Error de validación',
      schema: {
        code: 400,
        success: false,
        message: "El campo nombre es requerido",
        errorData: []
      }
    }
    #swagger.responses[401] = {
      description: 'Token inválido o expirado',
      schema: {
        code: 401,
        success: false,
        message: "Las credenciales de autenticación no son válidas",
        errorData: []
      }
    }
    #swagger.responses[500] = {
      description: 'Error inesperado',
      schema: {
        code: 500,
        success: false,
        message: "Ha ocurrido un error inesperado",
        errorData: ["PL/SQL NOT CONFIGURED"]
      }
    }
  */
  pacienteController.updatePatient
);

route.delete('/paciente/:id',
  /*
    #swagger.tags = ['Paciente']
    #swagger.summary = 'Inactiva un paciente'
    #swagger.parameters['token'] = { in: 'header', description: 'Token de sesion', required: true }
    #swagger.responses[200] = {
      description: 'Respuesta exitosa',
      schema: {
        success: true,
        message: "Pacientes obtenidos correctamente"
    }
    }
    #swagger.responses[400] = {
      description: 'Error de validación',
      schema: {
        code: 400,
        success: false,
        message: "El campo nombre es requerido",
        errorData: []
      }
    }
    #swagger.responses[401] = {
      description: 'Token inválido o expirado',
      schema: {
        code: 401,
        success: false,
        message: "Las credenciales de autenticación no son válidas",
        errorData: []
      }
    }
    #swagger.responses[500] = {
      description: 'Error inesperado',
      schema: {
        code: 500,
        success: false,
        message: "Ha ocurrido un error inesperado",
        errorData: ["PL/SQL NOT CONFIGURED"]
      }
    }
  */
  pacienteController.deletePatient
);

route.get('/transferencias-bancarias',
  /*
    #swagger.tags = ['Transferencias bancarias']
    #swagger.summary = 'Devuelve un json de las transferencias bancarias'
    #swagger.parameters['token'] = { in: 'header', description: 'Token de sesion', required: true }
    #swagger.responses[200] = {
      description: 'Respuesta exitosa',
      schema: {
        success: true,
        message: "Trasnferencias bancarias obtenidos correctamente",
        data: [
          {
            "user": "dmales",
            "branch": "Sucursal ficticia virtual",
            "price": 123.45,
            "created_at": "25/11/2025 11:00",
            "issuing_bank": "Banco Guayaquil",
            "observation": "Sin observacion",
            "account": "1234556789",
            "cod_transfer": "TRX99999999",
            "voucher": "0122-1222125-44444",
            "service": "Laboratorio"
          }
        ]
    }
    }
    #swagger.responses[400] = {
      description: 'Error de validación',
      schema: {
        code: 400,
        success: false,
        message: "El campo nombre es requerido",
        errorData: []
      }
    }
    #swagger.responses[401] = {
      description: 'Token inválido o expirado',
      schema: {
        code: 401,
        success: false,
        message: "Las credenciales de autenticación no son válidas",
        errorData: []
      }
    }
    #swagger.responses[500] = {
      description: 'Error inesperado',
      schema: {
        code: 500,
        success: false,
        message: "Ha ocurrido un error inesperado",
        errorData: ["PL/SQL NOT CONFIGURED"]
      }
    }
  */
  banckTransfersController.getAllBanckTranfers
);

export default route;
