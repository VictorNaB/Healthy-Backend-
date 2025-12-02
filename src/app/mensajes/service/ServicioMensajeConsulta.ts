import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_mensajes } from "../repository/Sql_Mensajes";

class ServicioMensajeConsulta {
  protected static async obtenerTodos(res: Response): Promise<any> {
    await pool
      .result(sql_mensajes.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ Respuesta: "Se dañó el SQL mano" });
      });
  }
}

export default ServicioMensajeConsulta;
