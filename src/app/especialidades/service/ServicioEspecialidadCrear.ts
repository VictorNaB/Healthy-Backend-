import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_especialidad } from "../repository/Sql_Especialidades";
import Especialidad from "../model/Especialidades";

class ServicioEspecialidadCrear {
  protected static async grabarEspecialidad(obj: Especialidad, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const especialidades = await consulta.one(sql_especialidad.HOW_MANY, [obj.Nombre]);
        if (especialidades.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_especialidad.ADD, [obj.Nombre]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe una especialidad con ese nombre mano" });
            break;
          default:
            res.status(200).json({ objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al crear especialidad" });
      });
  }
}

export default ServicioEspecialidadCrear;
