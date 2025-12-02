import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_pagos } from "../repository/Sql_Pagos";

class ServicioPagosConsulta {
  protected static async obtenerTodos(res: Response): Promise<any> {
    await pool
      .result(sql_pagos.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ Respuesta: "Error al obtener los pagos" });
      });
  }
}

export default ServicioPagosConsulta;
