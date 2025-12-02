import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_historial_clinico } from "../repository/Sql_HistoriaClinico";

class ServicioHistorialClinicoConsulta {
  protected static async obtenerTodos(res: Response): Promise<any> {
    await pool
      .result(sql_historial_clinico.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ Respuesta: "Se dañó el SQL mano" });
      });
  }
}

export default ServicioHistorialClinicoConsulta;
