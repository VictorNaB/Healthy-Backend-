import { Response } from "express";
import DetalleTratamiento from "../model/Detalle_tratamiento";
import pool from "../../../config/connection/dbConnections";
import { sql_detalle_tratamiento } from "../repository/Sql_DetalleTratamiento";

class ServicioDetalleTratamientoBorrar {
  protected static async borrar(obj: DetalleTratamiento, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_detalle_tratamiento.DELETE, [obj.CodDetalle]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Ya borré el detalle de tratamiento mano",
          "filas Borradas": respuesta.rowCount,
        });
      })
      .catch((mierror) => {
        console.log(mierror);
        res.status(400).json({ respuesta: "Error eliminando detalle" });
      });
  }
}

export default ServicioDetalleTratamientoBorrar;
