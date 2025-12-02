import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Acceso from "../model/Acceso";
import { sql_accesos } from "../repository/Sql_Accesos";

class ServicioAccesoActualizar {
  protected static async actualizarAcceso(obj: Acceso, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        // Verificar si el correo ya existe en otro usuario
        const accesos = await consulta.one(sql_accesos.HOW_MANY, [obj.CorreoAcceso]);
        if (accesos.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_accesos.UPDATE, [
            obj.CodUsuario,
            obj.CorreoAcceso,
            obj.ContrasenaAcceso,
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe ese correo mano" });
            break;

          default:
            res.status(200).json({
              respuesta: "Todo bien mano",
              detalle: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Fatal error!!!" });
      });
  }
}

export default ServicioAccesoActualizar;
