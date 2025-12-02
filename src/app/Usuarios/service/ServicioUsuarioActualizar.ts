import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Usuario from "../model/Usuario";
import { sql_usuarios } from "../repository/Sql_Usuarios";

class ServicioUsuarioActualizar {
  protected static async actualizarUsuario(obj: Usuario, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        // Verificar si existe otro usuario con el mismo número de documento
        const existe = await consulta.one(sql_usuarios.HOW_MANY, [
          obj.numeroDocumento,
        ]);

        if (existe.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.one(sql_usuarios.UPDATE, [
            obj.codUsuario,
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

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res
              .status(400)
              .json({ respuesta: "Ya existe otro usuario con ese número de documento." });
            break;
          default:
            res.status(200).json({
              respuesta: "Usuario actualizado correctamente.",
              objActualizado,
            });
            break;
        }
      })
      .catch((error) => {
        console.error(error);
        res.status(400).json({ respuesta: "Error al actualizar el usuario." });
      });
  }
}

export default ServicioUsuarioActualizar;
