import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_usuarios } from "../repository/Sql_Usuarios";

class ServicioUsuarioConsulta {
  protected static async obtenerTodos(res: Response): Promise<any> {
    await pool
      .result(sql_usuarios.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error consultando los usuarios" });
      });
  }

  protected static async obtenerPorId(codUsuario: number, res: Response): Promise<any> {
    await pool
      .oneOrNone(sql_usuarios.FIND_BY_ID, [codUsuario])
      .then((usuario) => {
        if (usuario) {
          res.status(200).json(usuario);
        } else {
          res.status(404).json({ respuesta: "Usuario no encontrado" });
        }
      })
      .catch((miError) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error consultando por ID" });
      });
  }
}

export default ServicioUsuarioConsulta;
