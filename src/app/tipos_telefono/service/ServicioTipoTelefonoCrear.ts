import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import TipoTelefono from "../model/TipoTelefono";
import { sql_tipos_telefono } from "../repository/Sql_TiposTelefonos";

class ServicioTipoTelefonoCrear {
  protected static async grabarTipoTelefono(obj: TipoTelefono, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const existe = await consulta.one(sql_tipos_telefono.HOW_MANY, [obj.Nombre]);
        if (existe.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_tipos_telefono.ADD, [obj.Nombre]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe un tipo de teléfono con ese nombre." });
            break;
          default:
            res.status(200).json({ respuesta: "Tipo de teléfono creado correctamente.", objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error al crear tipo de teléfono." });
      });
  }
}

export default ServicioTipoTelefonoCrear;
