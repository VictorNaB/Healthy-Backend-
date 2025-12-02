import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_roles_funcionalidades } from "../repository/Sql_RolesFuncionalidad";

class ServicioRolFuncionalidadConsulta {
  protected static async obtenerTodos(res: Response): Promise<any> {
    await pool
      .result(sql_roles_funcionalidades.FIND_ALL)
      .then((misDatos) => {
        res.status(200).json(misDatos.rows);
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({
          Respuesta: "Error al obtener las relaciones rol-funcionalidad",
        });
      });
  }
}

export default ServicioRolFuncionalidadConsulta;
