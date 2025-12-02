import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import NotaSesion from "../model/NotaSesion";
import { sql_notas_sesion } from "../repository/Sql_NotasSesion";

class ServicioNotaSesionBorrar {
  protected static async borrar(obj: NotaSesion, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_notas_sesion.DELETE, [obj.CodNota]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Nota de sesión eliminada correctamente",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((error) => {
        console.log(error);
        res.status(400).json({ respuesta: "Error eliminando nota de sesión" });
      });
  }
}

export default ServicioNotaSesionBorrar;
