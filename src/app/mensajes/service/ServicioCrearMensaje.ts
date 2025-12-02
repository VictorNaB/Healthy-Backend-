import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_mensajes } from "../repository/Sql_Mensajes";
import Mensaje from "../model/Mensajes";

class ServicioMensajeCrear {
  protected static async grabarMensaje(obj: Mensaje, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const existe = await consulta.one(sql_mensajes.HOW_MANY, [
          obj.CodRemitente,obj.CodDestinatario
        ]);

        if (existe.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_mensajes.ADD, [
            obj.CodCita,
            obj.CodRemitente,
            obj.CodDestinatario,
            obj.Contenido,
            obj.FechaEnvio,
            obj.Estado
          ]);   
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe un mensaje igual mano" });
            break;
          default:
            res.status(200).json({ objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al registrar mensaje" });
      });
  }
}

export default ServicioMensajeCrear;
