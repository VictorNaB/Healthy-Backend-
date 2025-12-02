import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import TipoDocumento from "../model/TipoDocumento";
import { sql_tipos_documento } from "../repository/Sql_TiposDocumentos";

class ServicioTipoDocumentoCrear {
  protected static async grabarTipoDocumento(obj: TipoDocumento, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const existe = await consulta.one(sql_tipos_documento.HOW_MANY, [obj.Nombre]);
        if (existe.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_tipos_documento.ADD, [obj.Nombre]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ese tipo de documento ya existe." });
            break;
          default:
            res.status(200).json({ respuesta: "Tipo de documento creado.", objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error al crear tipo de documento." });
      });
  }
}

export default ServicioTipoDocumentoCrear;
