import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_metodos_pago } from "../repository/Sql_MetodosPago";
import MetodoPago from "../model/MetodoPago";

class ServicioMetodoPagoCrear {
  protected static async grabarMetodoPago(obj: MetodoPago, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const existe = await consulta.one(sql_metodos_pago.HOW_MANY, [obj.Nombre]);
        if (existe.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_metodos_pago.ADD, [obj.Nombre]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe un método de pago con ese nombre mano" });
            break;
          default:
            res.status(200).json({ objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al registrar método de pago" });
      });
  }
}

export default ServicioMetodoPagoCrear;
