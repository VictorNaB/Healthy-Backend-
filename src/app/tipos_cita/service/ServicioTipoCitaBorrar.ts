import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import TipoCita from "../model/TipoCita";
import { sql_tipos_cita } from "../repository/Sql_TipoCita";

class ServicioTipoCitaBorrar {
  protected static async borrar(obj: TipoCita, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_tipos_cita.DELETE, [obj.CodTipoCita]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Tipo de cita eliminado correctamente.",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((miError) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error al eliminar tipo de cita." });
      });
  }
}

export default ServicioTipoCitaBorrar;
