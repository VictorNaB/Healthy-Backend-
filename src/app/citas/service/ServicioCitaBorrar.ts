import { Response } from "express";
import Cita from "../model/Cita";
import pool from "../../../config/connection/dbConnections";
import { sql_citas } from "../repository/Sql_Citas";

class ServicioCitaBorrar {
  protected static async borrar(obj: Cita, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_citas.DELETE, [obj.CodCita]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Ya borré la cita mano",
          "filas Borradas": respuesta.rowCount,
        });
      })
      .catch((mierror) => {
        console.log(mierror);
        res.status(400).json({ respuesta: "Error eliminando cita" });
      });
  }
}

export default ServicioCitaBorrar;
