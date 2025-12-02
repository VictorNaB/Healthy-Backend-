import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import MetodoPago from "../model/MetodoPago";
import { sql_metodos_pago } from "../repository/Sql_MetodosPago";

class ServicioMetodoPagoBorrar {
  protected static async borrar(obj: MetodoPago, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_metodos_pago.DELETE, [obj.CodMetodoPago]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Método de pago eliminado correctamente",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((mierror) => {
        console.log(mierror);
        res.status(400).json({ respuesta: "Error eliminando método de pago" });
      });
  }
}

export default ServicioMetodoPagoBorrar;
