import { Response } from "express";
import Acceso from "../model/Acceso";
import pool from "../../../config/connection/dbConnections";
import { sql_accesos } from "../repository/Sql_Accesos";

class ServicioAccesoBorrar {
  protected static async borrar(obj: Acceso, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_accesos.DELETE, [obj.CodUsuario]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Ya lo borré mano",
          "filas Borradas": respuesta.rowCount,
        });
      })
      .catch((mierror) => {
        console.log(mierror);
        res.status(400).json({ respuesta: "Error eliminando acceso" });
      });
  }
}

export default ServicioAccesoBorrar;
