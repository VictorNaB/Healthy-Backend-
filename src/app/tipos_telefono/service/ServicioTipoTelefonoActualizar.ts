import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import TipoTelefono from "../model/TipoTelefono";
import { sql_tipos_telefono } from "../repository/Sql_TiposTelefonos";

class ServicioTipoTelefonoActualizar {
  protected static async actualizarTipoTelefono(obj: TipoTelefono, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const existe = await consulta.one(sql_tipos_telefono.HOW_MANY, [obj.Nombre]);
        if (existe.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_tipos_telefono.UPDATE, [
            obj.CodTipoTelefono,
            obj.Nombre,
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res
              .status(400)
              .json({ respuesta: "Ya existe un tipo de teléfono con ese nombre." });
            break;

          default:
            res.status(200).json({
              respuesta: "Tipo de teléfono actualizado correctamente.",
              detalle: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.error(miError);
        res.status(400).json({ respuesta: "Error al actualizar tipo de teléfono." });
      });
  }
}

export default ServicioTipoTelefonoActualizar;
