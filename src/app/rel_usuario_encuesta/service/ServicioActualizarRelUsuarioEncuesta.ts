import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import RelUsuarioEncuesta from "../model/RelUsuarioEncuesta";
import { sql_rel_usuario_encuesta } from "../repository/Sql_UsuarioEncuesta";


class ServicioRelUsuarioEncuestaActualizar {
  protected static async actualizarRelacion(obj: RelUsuarioEncuesta, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const existe = await consulta.one(sql_rel_usuario_encuesta.HOW_MANY, [
          obj.CodUsuario
        ]);

        if (existe.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_rel_usuario_encuesta.UPDATE, [
            obj.CodUsuario,
            obj.CodEncuesta
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({
              respuesta: "Ya existe una relación con esos valores.",
            });
            break;

          default:
            res.status(200).json({
              respuesta: "Relación actualizada correctamente",
              detalle: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al actualizar la relación" });
      });
  }
}

export default ServicioRelUsuarioEncuestaActualizar;
