import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Especialidad from "../model/Especialidades";
import { sql_especialidad } from "../repository/Sql_Especialidades";

class ServicioEspecialidadActualizar {
  protected static async actualizarEspecialidad(obj: Especialidad, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const especialidades = await consulta.one(sql_especialidad.HOW_MANY, [obj.Nombre]);
        if (especialidades.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_especialidad.UPDATE, [
            obj.Nombre,
            obj.CodEspecialidad,
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe esa especialidad mano" });
            break;
          default:
            res.status(200).json({
              respuesta: "Especialidad actualizada correctamente",
              filasAfectadas: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error actualizando especialidad" });
      });
  }
}

export default ServicioEspecialidadActualizar;
