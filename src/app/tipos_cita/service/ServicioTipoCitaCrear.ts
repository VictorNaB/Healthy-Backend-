import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import TipoCita from "../model/TipoCita";
import { sql_tipos_cita } from "../repository/Sql_TipoCita";

class ServicioTipoCitaCrear {
  protected static async grabarTipoCita(obj: TipoCita, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const tipos = await consulta.one(sql_tipos_cita.HOW_MANY, [obj.Nombre]);
        if (tipos.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_tipos_cita.ADD, [obj.Nombre]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res
              .status(400)
              .json({ respuesta: "Ya existe un tipo de cita con ese nombre." });
            break;
          default:
            res.status(200).json({ respuesta: "Tipo de cita creado.", objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al crear tipo de cita." });
      });
  }
}

export default ServicioTipoCitaCrear;
