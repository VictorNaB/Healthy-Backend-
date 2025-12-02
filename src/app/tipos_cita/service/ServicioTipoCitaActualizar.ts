import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import TipoCita from "../model/TipoCita";
import { sql_tipos_cita } from "../repository/Sql_TipoCita";

class ServicioTipoCitaActualizar {
  protected static async actualizarTipoCita(obj: TipoCita, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const tipos = await consulta.one(sql_tipos_cita.HOW_MANY, [obj.Nombre]);
        if (tipos.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_tipos_cita.UPDATE, [
            obj.CodTipoCita,
            obj.Nombre,
           
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res
              .status(400)
              .json({ respuesta: "Ya existe un tipo de cita con ese nombre." });
            break;
          default:
            res.status(200).json({
              respuesta: "Tipo de cita actualizado correctamente.",
              detalle: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error al actualizar tipo de cita." });
      });
  }
}

export default ServicioTipoCitaActualizar;
