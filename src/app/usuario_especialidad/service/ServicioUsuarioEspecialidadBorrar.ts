import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import UsuarioEspecialidad from "../model/Usuario_Especialidad";
import { sql_usuario_especialidad } from "../repository/Sql_UsuarioEspecialidad";


class ServicioUsuarioEspecialidadBorrar {
  protected static async borrar(
    obj: UsuarioEspecialidad,
    res: Response
  ): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_usuario_especialidad.DELETE, [
          obj.CodUsuario,
          obj.CodEspecialidad,
        ]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Relación usuario-especialidad eliminada correctamente.",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((error) => {
        console.error(error);
        res
          .status(400)
          .json({ respuesta: "Error al eliminar la relación usuario-especialidad." });
      });
  }
}

export default ServicioUsuarioEspecialidadBorrar;
