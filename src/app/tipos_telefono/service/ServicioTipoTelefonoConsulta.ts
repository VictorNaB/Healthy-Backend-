import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_tipos_telefono } from "../repository/Sql_TiposTelefonos";

class ServicioTipoTelefonoConsulta {
  protected static async obtenerTodos(res: Response): Promise<any> {
    await pool
      .result(sql_tipos_telefono.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error al consultar tipos de teléfono." });
      });
  }
}

export default ServicioTipoTelefonoConsulta;
