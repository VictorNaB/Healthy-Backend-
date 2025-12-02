import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Usuario from "../model/Usuario";
import { sql_usuarios } from "../repository/Sql_Usuarios";

class ServicioUsuarioEliminar {
  protected static async eliminarUsuario(objUsuario: Usuario, res: Response): Promise<any> {
    await pool
      .task((consulta) => consulta.result(sql_usuarios.DELETE, [objUsuario.codUsuario]))
      .then((respuesta) => {
        if (respuesta.rowCount > 0) {
          res.status(200).json({ respuesta: "Usuario eliminado correctamente", filasBorradas: respuesta.rowCount });
        } else {
          res.status(404).json({ respuesta: "Usuario no encontrado" });
        }
      })
      .catch((miError) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error eliminando el usuario" });
      });
  }
}

export default ServicioUsuarioEliminar;
