import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import MetodoPago from "../model/MetodoPago";
import { sql_metodos_pago } from "../repository/Sql_MetodosPago";

class ServicioMetodoPagoActualizar {
  protected static async actualizarMetodoPago(obj: MetodoPago, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const existe = await consulta.one(sql_metodos_pago.HOW_MANY, [obj.CodMetodoPago]);
        if (existe.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_metodos_pago.UPDATE, [
            obj.CodMetodoPago,
            obj.Nombre
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe un método de pago con ese nombre mano" });
            break;
          default:
            res.status(200).json({
              respuesta: "Método de pago actualizado correctamente",
              filasAfectadas: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error actualizando método de pago" });
      });
  }
}

export default ServicioMetodoPagoActualizar;
