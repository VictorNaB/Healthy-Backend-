import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import RelRolFuncionalidad from "../model/RelRolFuncionalidad";
import { sql_roles_funcionalidades } from "../repository/Sql_RolesFuncionalidad";

class ServicioRolFuncionalidadActualizar {
  protected static async actualizarRelacion(obj: RelRolFuncionalidad, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        const existe = await consulta.one(sql_roles_funcionalidades.HOW_MANY, [
          obj.CodRol,
          obj.CodFuncionalidad,
        ]);

        if (existe.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_roles_funcionalidades.UPDATE, [
            obj.CodRol,
            obj.CodFuncionalidad,
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({
              respuesta: "Ya existe una relación con esos valores.",
            });
            break;

          default:
            res.status(200).json({
              respuesta: "Relación actualizada correctamente",
              detalle: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((miError: any) => {
        console.log(miError);
        res.status(400).json({ respuesta: "Error al actualizar la relación" });
      });
  }
}

export default ServicioRolFuncionalidadActualizar;
