import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_detalle_tratamiento } from "../repository/Sql_DetalleTratamiento";
import DetalleTratamiento from "../model/Detalle_tratamiento";

class ServicioDetalleTratamientoCrear {
  protected static async grabarDetalle(obj: DetalleTratamiento, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        // Verificar si ya existe un detalle igual
        const detalles = await consulta.one(sql_detalle_tratamiento.HOW_MANY, [
          obj.CodDetalle,
          obj.TipoIntervencion,
          obj.Frecuencia,
        ]);

        if (detalles.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_detalle_tratamiento.ADD, [
            obj.CodTratamiento,
            obj.TipoIntervencion,
            obj.Descripcion,
            obj.Frecuencia,
            obj.Observaciones,
            obj.FechaRegistro,
          ]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res
              .status(400)
              .json({ respuesta: "Ya existe un detalle igual para este tratamiento mano" });
            break;
          default:
            res.status(200).json({ objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al registrar detalle de tratamiento" });
      });
  }
}

export default ServicioDetalleTratamientoCrear;
