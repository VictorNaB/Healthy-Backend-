import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Usuario from "../model/Usuario";
import { sql_usuarios } from "../repository/Sql_Usuarios";

class ServicioUsuarioCrear {
  protected static async crearUsuario(obj: Usuario, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        // Verificar si ya existe un usuario con ese número de documento
        const existe = await consulta.one(sql_usuarios.HOW_MANY, [
          obj.numeroDocumento,
        ]);

        if (existe.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_usuarios.ADD, [
            obj.nombres,
            obj.apellidos,
            obj.fechaNacimiento,
            obj.genero,
            obj.direccion,
            obj.numeroTelefono,
            obj.codTipoTelefono,
            obj.codTipoDocumento,
            obj.numeroDocumento,
            obj.numeroLicencia,
            obj.codRol,
          ]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res
              .status(400)
              .json({ respuesta: "El usuario ya está registrado en la base de datos." });
            break;
          default:
            res.status(200).json({
              respuesta: "Usuario creado correctamente.",
              objGrabado,
            });
            break;
        }
      })
      .catch((error) => {
        console.error(error);
        res.status(400).json({ respuesta: "Error al crear el usuario." });
      });
  }
}

export default ServicioUsuarioCrear;
