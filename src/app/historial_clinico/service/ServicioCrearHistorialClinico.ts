import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_historial_clinico } from "../repository/Sql_HistoriaClinico";
import HistorialClinico from "../model/HistorialClinico";

class ServicioHistorialClinicoCrear {
  protected static async grabarHistorial(obj: HistorialClinico, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const historial = await consulta.one(sql_historial_clinico.HOW_MANY, [
          obj.CodPaciente
        ]);

        if (historial.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_historial_clinico.ADD, [
            obj.CodPaciente,
            obj.IdTratamiento,
            obj.Diagnostico,
            obj.FechaRegistro,
          ]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({
              respuesta: "Ya existe un historial con ese diagnóstico para el paciente mano",
            });
            break;
          default:
            res.status(200).json({ objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al crear historial clínico" });
      });
  }
}

export default ServicioHistorialClinicoCrear;
