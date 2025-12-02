import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_encuestas } from "../repository/Sql_Encuestas";
import Encuesta from "../model/Encuestas";

class ServicioEncuestaCrear {
  protected static async grabarEncuesta(obj: Encuesta, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const encuestas = await consulta.one(sql_encuestas.HOW_MANY, [obj.Descripcion]);
        if (encuestas.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_encuestas.ADD, [
            obj.Nombre,
            obj.LinkEncuesta,
            obj.Descripcion,
          ]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe una encuesta con ese título mano" });
            break;
          default:
            res.status(200).json({ objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al crear encuesta" });
      });
  }
}

export default ServicioEncuestaCrear;
