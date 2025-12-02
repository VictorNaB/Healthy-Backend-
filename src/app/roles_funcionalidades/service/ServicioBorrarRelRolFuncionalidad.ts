import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import RelRolFuncionalidad from "../model/RelRolFuncionalidad";
import { sql_roles_funcionalidades } from "../repository/Sql_RolesFuncionalidad";

class ServicioRolFuncionalidadBorrar {
  protected static async borrarRelacion(obj: RelRolFuncionalidad, res: Response): Promise<any> {
    await pool
      .task((consulta) => {
        return consulta.result(sql_roles_funcionalidades.DELETE, [
          obj.CodRol,
          obj.CodFuncionalidad,
        ]);
      })
      .then((respuesta) => {
        res.status(200).json({
          respuesta: "Relación rol-funcionalidad eliminada correctamente",
          filasBorradas: respuesta.rowCount,
        });
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({
          respuesta: "Error al eliminar la relación rol-funcionalidad",
        });
      });
  }
}

export default ServicioRolFuncionalidadBorrar;
