import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import TipoDocumento from "../model/TipoDocumento";
import { sql_tipos_documento } from "../repository/Sql_TiposDocumentos";

class ServicioTipoDocumentoBorrar {
  protected static async borrar(obj: TipoDocumento, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_tipos_documento.DELETE, [obj.CodTipoDocumento]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Tipo de documento eliminado correctamente.",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((miError) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error al eliminar tipo de documento." });
      });
  }
}

export default ServicioTipoDocumentoBorrar;
