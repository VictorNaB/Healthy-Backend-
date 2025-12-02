import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import TipoTelefono from "../model/TipoTelefono";
import { sql_tipos_telefono } from "../repository/Sql_TiposTelefonos";

class ServicioTipoTelefonoBorrar {
  protected static async borrar(obj: TipoTelefono, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_tipos_telefono.DELETE, [obj.CodTipoTelefono]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Tipo de teléfono eliminado correctamente.",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((miError) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error al eliminar tipo de teléfono." });
      });
  }
}

export default ServicioTipoTelefonoBorrar;
