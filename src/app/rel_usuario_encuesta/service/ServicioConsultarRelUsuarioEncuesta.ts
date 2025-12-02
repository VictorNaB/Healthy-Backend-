import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_rel_usuario_encuesta } from "../repository/Sql_UsuarioEncuesta";

class ServicioRelUsuarioEncuestaConsulta {
  protected static async obtenerTodos(res: Response): Promise<any> {
    await pool
      .result(sql_rel_usuario_encuesta.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ Respuesta: "Error al obtener las relaciones usuario-encuesta" });
      });
  }
}

export default ServicioRelUsuarioEncuestaConsulta;
