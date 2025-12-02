import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_tratamientos } from "../repository/Sql_Tratamientos";

class ServicioTratamientoConsulta {
  protected static async obtenerTodos(res: Response): Promise<any> {
    await pool
      .result(sql_tratamientos.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error al consultar tratamientos." });
      });
  }
}

export default ServicioTratamientoConsulta;
