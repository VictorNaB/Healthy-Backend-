import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_usuario_especialidad } from "../repository/Sql_UsuarioEspecialidad";

class ServicioUsuarioEspecialidadConsulta {
  protected static async obtenerTodos(res: Response): Promise<any> {
    await pool
      .result(sql_usuario_especialidad.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((error) => {
        console.error(error);
        res
          .status(400)
          .json({ respuesta: "Error al consultar usuario-especialidad." });
      });
  }
}

export default ServicioUsuarioEspecialidadConsulta;
