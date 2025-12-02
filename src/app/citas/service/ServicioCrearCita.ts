import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_citas } from "../repository/Sql_Citas";
import Cita from "../model/Cita";

class ServicioCitaCrear {
  protected static async grabarCita(obj: Cita, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        // Verificar si ya existe una cita igual (paciente, especialista y fecha)
        const citaExistente = await consulta.one(sql_citas.HOW_MANY, [
          obj.CodCita,
          obj.CodEspecialista,
          obj.FechaInicio,
        ]);

        if (citaExistente.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_citas.ADD, [
            obj.CodPaciente,
            obj.CodEspecialista,
            obj.CodTipoCita,
            obj.CodTratamiento,
            obj.FechaInicio,
            obj.FechaFin,
            obj.Estado,
            obj.Motivo,
            obj.EnlaceVideollamada,
          ]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res
              .status(400)
              .json({ respuesta: "Ya existe una cita en esa fecha mano" });
            break;
          default:
            res.status(200).json({ objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al registrar cita" });
      });
  }
}

export default ServicioCitaCrear;
