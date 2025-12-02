import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import Mensaje from "../model/Mensajes";
import { sql_mensajes } from "../repository/Sql_Mensajes";

class ServicioMensajeActualizar {
  protected static async actualizarMensaje(obj: Mensaje, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const existe = await consulta.one(sql_mensajes.HOW_MANY, [
          obj.CodRemitente,obj.CodDestinatario
          
        ]);

        if (existe.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_mensajes.UPDATE, [
            obj.CodMensaje,
            obj.CodCita,
            obj.CodRemitente,
            obj.CodDestinatario,
            obj.Contenido,
            obj.FechaEnvio,
            obj.Estado
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Ya existe un mensaje igual mano" });
            break;
          default:
            res.status(200).json({
              respuesta: "Mensaje actualizado correctamente",
              filasAfectadas: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error actualizando mensaje" });
      });
  }
}

export default ServicioMensajeActualizar;
