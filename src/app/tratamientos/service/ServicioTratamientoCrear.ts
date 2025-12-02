import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Tratamiento from "../model/Tratamiento";
import { sql_tratamientos } from "../repository/Sql_Tratamientos";

class ServicioTratamientoCrear {
  protected static async grabarTratamiento(obj: Tratamiento, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        // Validar si ya existe un tratamiento similar
        const existe = await consulta.one(sql_tratamientos.HOW_MANY, [
          obj.CodPaciente,
          obj.CodEspecialista,
          obj.DiagnosticoAsociado,
          obj.FechaInicio,
        ]);

        if (existe.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_tratamientos.ADD, [
            obj.CodPaciente,
            obj.CodEspecialista,
            obj.CodHistorial,
            obj.DiagnosticoAsociado,
            obj.Objetivos,
            obj.Estado,
            obj.FechaInicio,
            obj.FechaFin,
          ]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res
              .status(400)
              .json({ respuesta: "Ya existe un tratamiento similar registrado." });
            break;
          default:
            res.status(200).json({
              respuesta: "Tratamiento creado correctamente.",
              objGrabado,
            });
            break;
        }
      })
      .catch((error) => {
        console.error(error);
        res.status(400).json({ respuesta: "Error al registrar tratamiento." });
      });
  }
}

export default ServicioTratamientoCrear;
