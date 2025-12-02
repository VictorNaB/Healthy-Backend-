import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_notas_sesion } from "../repository/Sql_NotasSesion";

class ServicioNotaSesionConsulta {
  protected static async obtenerTodas(res: Response): Promise<any> {
    await pool
      .result(sql_notas_sesion.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ Respuesta: "Se dañó el SQL mano" });
      });
  }
}

export default ServicioNotaSesionConsulta;
