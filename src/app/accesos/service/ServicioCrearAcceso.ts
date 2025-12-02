import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_accesos } from "../repository/Sql_Accesos";
import Acceso from "../model/Acceso";

class ServicioAccesoCrear {
  protected static async grabarAcceso(obj: Acceso, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        // Verificar si el correo ya existe
        const accesos = await consulta.one(sql_accesos.HOW_MANY, [obj.CorreoAcceso]);
        if (accesos.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_accesos.ADD, [obj.CodUsuario,obj.CorreoAcceso,obj.ContrasenaAcceso]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "El correo ya está registrado" });
            break;
          default:
            res.status(200).json({ objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al registrar acceso" });
      });
  }
}

export default ServicioAccesoCrear;
