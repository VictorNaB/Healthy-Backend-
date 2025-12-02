import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Cita from "../model/Cita";
import { sql_citas } from "../repository/Sql_Citas";

class ServicioCitaActualizar {
  protected static async actualizarCita(obj: Cita, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const citas = await consulta.one(sql_citas.HOW_MANY, [
          obj.CodCita,
          obj.CodEspecialista,
          obj.FechaInicio,
        ]);

        if (citas.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_citas.UPDATE, [
            obj.CodCita,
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

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({
              respuesta: "Ya existe una cita igual mano",
            });
            break;

          default:
            res.status(200).json({
              respuesta: "Todo bien mano",
              detalle: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Fatal error!!!" });
      });
  }
}

export default ServicioCitaActualizar;
