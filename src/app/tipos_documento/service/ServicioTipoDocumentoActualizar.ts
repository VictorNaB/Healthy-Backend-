import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import TipoDocumento from "../model/TipoDocumento";
import { sql_tipos_documento } from "../repository/Sql_TiposDocumentos";

class ServicioTipoDocumentoActualizar {
  protected static async actualizarTipoDocumento(obj: TipoDocumento, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const existe = await consulta.one(sql_tipos_documento.HOW_MANY, [obj.Nombre]);
        if (existe.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_tipos_documento.UPDATE, [
            obj.CodTipoDocumento,
            obj.Nombre
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res
              .status(400)
              .json({ respuesta: "Ya existe un tipo de documento con ese nombre." });
            break;

          default:
            res.status(200).json({
              respuesta: "Tipo de documento actualizado correctamente.",
              detalle: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error al actualizar tipo de documento." });
      });
  }
}

export default ServicioTipoDocumentoActualizar;
