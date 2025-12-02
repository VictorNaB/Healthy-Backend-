import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_tipos_documento } from "../repository/Sql_TiposDocumentos";

class ServicioTipoDocumentoConsulta {
  protected static async obtenerTodos(res: Response): Promise<any> {
    await pool
      .result(sql_tipos_documento.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error al consultar tipos de documento." });
      });
  }
}

export default ServicioTipoDocumentoConsulta;
