import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Encuesta from "../model/Encuestas";
import { sql_encuestas } from "../repository/Sql_Encuestas";

class ServicioBorrarEncuesta {
  protected static async borrar(obj: Encuesta, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_encuestas.DELETE, [obj.CodEncuesta]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Encuesta eliminada correctamente",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((mierror) => {
        console.log(mierror);
        res.status(400).json({ respuesta: "Error eliminando encuesta" });
      });
  }
}

export default ServicioBorrarEncuesta;
