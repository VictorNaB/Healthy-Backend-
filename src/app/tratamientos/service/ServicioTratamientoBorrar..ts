import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Tratamiento from "../model/Tratamiento";
import { sql_tratamientos } from "../repository/Sql_Tratamientos";

class ServicioTratamientoBorrar {
  protected static async borrar(obj: Tratamiento, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_tratamientos.DELETE, [obj.CodTratamiento]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Tratamiento eliminado correctamente.",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((error) => {
        console.error(error);
        res.status(400).json({ respuesta: "Error al eliminar tratamiento." });
      });
  }
}

export default ServicioTratamientoBorrar;
