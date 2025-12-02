import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import NotasSesion from "../model/NotaSesion";
import { sql_notas_sesion } from "../repository/Sql_NotasSesion";

class ServicioNotasSesionActualizar {
  protected static async actualizarNotasSesion(obj: NotasSesion, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        // Verificar si ya existe una nota con el mismo título (por ejemplo)
        const existe = await consulta.one(sql_notas_sesion.HOW_MANY, [obj.CodCita]);

        if (existe.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_notas_sesion.UPDATE, [
            obj.CodNota,
            obj.CodCita,
            obj.CodEspecialista,
            obj.Resumen,
            obj.Recomendaciones,
            obj.FechaRegistro,
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe una nota de sesión con ese título." });
            break;

          default:
            res.status(200).json({
              respuesta: "Nota de sesión actualizada correctamente.",
              detalle: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al actualizar la nota de sesión." });
      });
  }
}

export default ServicioNotasSesionActualizar;
