import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import HistorialClinico from "../model/HistorialClinico";
import { sql_historial_clinico } from "../repository/Sql_HistoriaClinico";

class ServicioHistorialClinicoActualizar {
  protected static async actualizarHistorial(obj: HistorialClinico, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const historial = await consulta.one(sql_historial_clinico.HOW_MANY, [
          obj.CodPaciente
        ]);

        if (historial.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_historial_clinico.UPDATE, [
            obj.CodHistorial,
            obj.CodPaciente,
            obj.IdTratamiento,
            obj.Diagnostico,
            obj.FechaRegistro,
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({
              respuesta: "Ya existe un historial con ese diagnóstico para ese paciente mano",
            });
            break;
          default:
            res.status(200).json({
              respuesta: "Historial clínico actualizado correctamente",
              filasAfectadas: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error actualizando historial clínico" });
      });
  }
}

export default ServicioHistorialClinicoActualizar;
