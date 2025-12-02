import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_disponibilidad } from "../repository/Sql_Disponibilidad";
import Disponibilidad from "../model/Disponibilidad";

class ServicioDisponibilidadCrear {
  protected static async grabarDisponibilidad(obj: Disponibilidad, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const disponibilidad = await consulta.one(sql_disponibilidad.HOW_MANY, [
          obj.CodEspecialista,
          obj.DiaSemana,
          obj.HoraInicio,
          obj.HoraFin,
        ]);

        if (disponibilidad.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_disponibilidad.ADD, [
            obj.CodEspecialista,
            obj.DiaSemana,
            obj.HoraInicio,
            obj.HoraFin,
            obj.FechaInicio,
            obj.FechaFin,
            obj.Recurrente,
          ]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({
              respuesta: "Ya existe una disponibilidad igual para ese profesional mano",
            });
            break;
          default:
            res.status(200).json({ objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al registrar disponibilidad" });
      });
  }
}

export default ServicioDisponibilidadCrear;
