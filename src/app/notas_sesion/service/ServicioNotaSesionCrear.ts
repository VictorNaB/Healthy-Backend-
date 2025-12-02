import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_notas_sesion } from "../repository/Sql_NotasSesion";
import NotaSesion from "../model/NotaSesion";

class ServicioNotaSesionCrear {
  protected static async grabarNotaSesion(obj: NotaSesion, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const existe = await consulta.one(sql_notas_sesion.HOW_MANY, [
          obj.CodCita
        ]);

        if (existe.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_notas_sesion.ADD, [
            obj.CodCita,
            obj.CodEspecialista,
            obj.Resumen,
            obj.Recomendaciones,
            obj.FechaRegistro,
          ]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe una nota para esa cita y especialista" });
            break;
          default:
            res.status(200).json({ objGrabado });
            break;
        }
      })
      .catch((error) => {
        console.log(error);
        res.status(400).json({ respuesta: "Error al registrar nota de sesión" });
      });
  }
}

export default ServicioNotaSesionCrear;
