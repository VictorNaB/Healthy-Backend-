import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_pagos } from "../repository/Sql_Pagos";
import Pago from "../model/Pago";

class ServicioPagosCrear {
  protected static async grabarPago(obj: Pago, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const pagos = await consulta.one(sql_pagos.HOW_MANY, [obj.CodCita]);
        if (pagos.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_pagos.ADD, [
            obj.CodCita,
            obj.CodUsuario,
            obj.CodMetodoPago,
            obj.Monto,
            obj.FechaPago,
            obj.Comprobante,
          ]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe un pago con esa referencia" });
            break;
          default:
            res.status(200).json({ objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al registrar el pago" });
      });
  }
}

export default ServicioPagosCrear;
