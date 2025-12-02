import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Disponibilidad from "../model/Disponibilidad";
import { sql_disponibilidad } from "../repository/Sql_Disponibilidad";

class ServicioDisponibilidadBorrar {
  protected static async borrar(obj: Disponibilidad, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_disponibilidad.DELETE, [obj.CodDisponibilidad]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Disponibilidad eliminada correctamente",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((mierror) => {
        console.log(mierror);
        res.status(400).json({ respuesta: "Error eliminando disponibilidad" });
      });
  }
}

export default ServicioDisponibilidadBorrar;
