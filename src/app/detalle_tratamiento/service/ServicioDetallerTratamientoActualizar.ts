import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import DetalleTratamiento from "../model/Detalle_tratamiento";
import { sql_detalle_tratamiento } from "../repository/Sql_DetalleTratamiento";

class ServicioDetalleTratamientoActualizar {
  protected static async actualizarDetalle(obj: DetalleTratamiento, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const detalles = await consulta.one(sql_detalle_tratamiento.HOW_MANY, [
          obj.CodTratamiento,
          obj.TipoIntervencion,
          obj.Frecuencia,
        ]);

        if (detalles.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_detalle_tratamiento.UPDATE, [
            obj.CodTratamiento,
            obj.TipoIntervencion,
            obj.Descripcion,
            obj.Frecuencia,
            obj.Observaciones,
            obj.FechaRegistro,
            obj.CodDetalle,
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe un detalle igual mano" });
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

export default ServicioDetalleTratamientoActualizar;
