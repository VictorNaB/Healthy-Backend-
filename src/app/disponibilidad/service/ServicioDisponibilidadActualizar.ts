import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Disponibilidad from "../model/Disponibilidad";
import { sql_disponibilidad } from "../repository/Sql_Disponibilidad";

class ServicioDisponibilidadActualizar {
  protected static async actualizarDisponibilidad(obj: Disponibilidad, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const disponibilidad = await consulta.one(sql_disponibilidad.HOW_MANY, [
          obj.CodEspecialista,
          obj.DiaSemana,
          obj.HoraInicio,
          obj.HoraFin,
        ]);

        if (disponibilidad.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_disponibilidad.UPDATE, [
            obj.CodEspecialista,
            obj.DiaSemana,
            obj.HoraInicio,
            obj.HoraFin,
            obj.FechaInicio,
            obj.FechaFin,
            obj.Recurrente,
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe una disponibilidad igual mano" });
            break;

          default:
            res.status(200).json({
              respuesta: "Disponibilidad actualizada correctamente",
              filasAfectadas: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error actualizando disponibilidad" });
      });
  }
}

export default ServicioDisponibilidadActualizar;
