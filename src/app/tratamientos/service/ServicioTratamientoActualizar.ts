import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Tratamiento from "../model/Tratamiento";
import { sql_tratamientos } from "../repository/Sql_Tratamientos";

class ServicioTratamientoActualizar {
  protected static async actualizarTratamiento(obj: Tratamiento, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        // Validar si ya existe otro tratamiento igual
        const existe = await consulta.one(sql_tratamientos.HOW_MANY, [
          obj.CodPaciente,
          obj.CodEspecialista,
          obj.DiagnosticoAsociado,
          obj.FechaInicio,
        ]);

        if (existe.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_tratamientos.UPDATE, [
            obj.CodTratamiento,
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

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res
              .status(400)
              .json({ respuesta: "Ya existe un tratamiento similar registrado." });
            break;
          default:
            res.status(200).json({
              respuesta: "Tratamiento actualizado correctamente.",
              detalle: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((error) => {
        console.error(error);
        res.status(400).json({ respuesta: "Error al actualizar tratamiento." });
      });
  }
}

export default ServicioTratamientoActualizar;
