import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Pago from "../model/Pago";
import { sql_pagos } from "../repository/Sql_Pagos";

class ServicioPagosActualizar {
  protected static async actualizarPago(obj: Pago, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const pagos = await consulta.one(sql_pagos.HOW_MANY, [obj.CodCita]);
        if (pagos.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_pagos.UPDATE, [
            obj.CodPago,
            obj.CodCita,
            obj.CodUsuario,
            obj.CodMetodoPago,
            obj.Monto,
            obj.FechaPago,
            obj.Comprobante,
         
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe un pago con esa referencia" });
            break;
          default:
            res.status(200).json({
              respuesta: "Pago actualizado correctamente",
              detalle: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al actualizar el pago" });
      });
  }
}

export default ServicioPagosActualizar;
