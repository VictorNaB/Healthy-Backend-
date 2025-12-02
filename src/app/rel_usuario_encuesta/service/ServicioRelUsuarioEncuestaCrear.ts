import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_rel_usuario_encuesta } from "../repository/Sql_UsuarioEncuesta";
import RelUsuarioEncuesta from "../model/RelUsuarioEncuesta";

class ServicioRelUsuarioEncuestaCrear {
  protected static async grabarRelacion(obj: RelUsuarioEncuesta, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const existe = await consulta.one(sql_rel_usuario_encuesta.HOW_MANY, [
          obj.CodUsuario
        ]);

        if (existe.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_rel_usuario_encuesta.ADD, [
            obj.CodUsuario,
            obj.CodEncuesta,
          ]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Esa relación ya existe" });
            break;
          default:
            res.status(200).json({ objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al registrar la relación usuario-encuesta" });
      });
  }
}

export default ServicioRelUsuarioEncuestaCrear;
