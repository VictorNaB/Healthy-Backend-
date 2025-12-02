import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Encuesta from "../model/Encuestas";
import { sql_encuestas } from "../repository/Sql_Encuestas";

class ServicioEncuestaActualizar {
  protected static async actualizarEncuesta(obj: Encuesta, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const encuestas = await consulta.one(sql_encuestas.HOW_MANY, [obj.Descripcion]);
        if (encuestas.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_encuestas.UPDATE, [
            obj.CodEncuesta,
            obj.Nombre,
            obj.Descripcion,
            obj.LinkEncuesta,
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe una encuesta con ese título mano" });
            break;

          default:
            res.status(200).json({
              respuesta: "Encuesta actualizada correctamente",
              filasAfectadas: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error actualizando encuesta" });
      });
  }
}

export default ServicioEncuestaActualizar;
