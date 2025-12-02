import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import HistorialClinico from "../model/HistorialClinico";
import { sql_historial_clinico } from "../repository/Sql_HistoriaClinico";

class ServicioHistorialClinicoBorrar {
  protected static async borrar(obj: HistorialClinico, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_historial_clinico.DELETE, [obj.CodHistorial]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Historial clínico eliminado correctamente",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((mierror) => {
        console.log(mierror);
        res.status(400).json({ respuesta: "Error eliminando historial clínico" });
      });
  }
}

export default ServicioHistorialClinicoBorrar;
