import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Mensaje from "../model/Mensajes";
import { sql_mensajes } from "../repository/Sql_Mensajes";

class ServicioMensajeBorrar {
  protected static async borrar(obj: Mensaje, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_mensajes.DELETE, [obj.CodMensaje]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Mensaje eliminado correctamente",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((mierror) => {
        console.log(mierror);
        res.status(400).json({ respuesta: "Error eliminando mensaje" });
      });
  }
}

export default ServicioMensajeBorrar;
