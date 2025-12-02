import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Especialidad from "../model/Especialidades";
import { sql_especialidad } from "../repository/Sql_Especialidades";

class ServicioEspecialidadBorrar {
  protected static async borrar(obj: Especialidad, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_especialidad.DELETE, [obj.CodEspecialidad]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Especialidad eliminada correctamente",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((mierror) => {
        console.log(mierror);
        res.status(400).json({ respuesta: "Error eliminando especialidad" });
      });
  }
}

export default ServicioEspecialidadBorrar;
