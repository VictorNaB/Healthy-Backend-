import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import UsuarioEspecialidad from "../model/Usuario_Especialidad";
import { sql_usuario_especialidad } from "../repository/Sql_UsuarioEspecialidad";

class ServicioUsuarioEspecialidadCrear {
  protected static async grabarRelacion(
    obj: UsuarioEspecialidad,
    res: Response
  ): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const existe = await consulta.one(sql_usuario_especialidad.HOW_MANY, [
          obj.CodUsuario,
          obj.CodEspecialidad,
        ]);

        if (existe.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_usuario_especialidad.ADD, [
            obj.CodUsuario,
            obj.CodEspecialidad,
          ]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res
              .status(400)
              .json({ respuesta: "Esta relación ya existe en la base de datos." });
            break;
          default:
            res.status(200).json({
              respuesta: "Relación usuario-especialidad creada correctamente.",
              objGrabado,
            });
            break;
        }
      })
      .catch((error) => {
        console.error(error);
        res
          .status(400)
          .json({ respuesta: "Error al crear la relación usuario-especialidad." });
      });
  }
}

export default ServicioUsuarioEspecialidadCrear;
