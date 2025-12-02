import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_citas } from "../repository/Sql_Citas";

class ServicioCitaConsulta {
  protected static async obtenerTodos(res: Response): Promise<any> {
    await pool
      .result(sql_citas.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ Respuesta: "Se totió el SQL mano" });
      });
  }
}

export default ServicioCitaConsulta;
