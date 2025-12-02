import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_accesos } from "../repository/Sql_Accesos";

class ServicioAccesoConsulta {
  protected static async obtenerTodos(res: Response): Promise<any> {
    await pool
      .result(sql_accesos.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ Respuesta: "Se totió el SQL mano" });
      });
  }
}

export default ServicioAccesoConsulta;
