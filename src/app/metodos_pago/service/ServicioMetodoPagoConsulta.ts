import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_metodos_pago } from "../repository/Sql_MetodosPago";

class ServicioMetodoPagoConsulta {
  protected static async obtenerTodos(res: Response): Promise<any> {
    await pool
      .result(sql_metodos_pago.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ Respuesta: "Se dañó el SQL mano" });
      });
  }
}

export default ServicioMetodoPagoConsulta;
