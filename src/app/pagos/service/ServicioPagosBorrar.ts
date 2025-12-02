import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Pago from "../model/Pago";
import { sql_pagos } from "../repository/Sql_Pagos";

class ServicioPagosBorrar {
  protected static async borrar(obj: Pago, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_pagos.DELETE, [obj.CodPago]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Pago eliminado correctamente",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error eliminando el pago" });
      });
  }
}

export default ServicioPagosBorrar;
