import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import RelUsuarioEncuesta from "../model/RelUsuarioEncuesta";
import { sql_rel_usuario_encuesta } from "../repository/Sql_UsuarioEncuesta";

class ServicioRelUsuarioEncuestaBorrar {
  protected static async borrarRelacion(obj: RelUsuarioEncuesta, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_rel_usuario_encuesta.DELETE, [
          obj.CodUsuario,
          obj.CodEncuesta,  
        ]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Relación usuario-encuesta eliminada correctamente",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al eliminar la relación" });
      });
  }
}

export default ServicioRelUsuarioEncuestaBorrar;
