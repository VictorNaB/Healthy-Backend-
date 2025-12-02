import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_especialidad } from "../repository/Sql_Especialidades";

class ServicioEspecialidadConsulta {
  protected static async obtenerTodas(res: Response): Promise<any> {
    await pool
      .result(sql_especialidad.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ Respuesta: "Se dañó el SQL mano" });
      });
  }
}

export default ServicioEspecialidadConsulta;
