import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import { sql_roles_funcionalidades } from "../repository/Sql_RolesFuncionalidad";
import RelRolFuncionalidad from "../model/RelRolFuncionalidad";

class ServicioRolFuncionalidadCrear {
  protected static async grabarRelacion(obj: RelRolFuncionalidad, res: Response): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objGrabado: any;

        const existe = await consulta.one(sql_roles_funcionalidades.HOW_MANY, [
          obj.CodRol,
          obj.CodFuncionalidad,
        ]);

        if (existe.cantidad == 0) {
          caso = 2;
          objGrabado = await consulta.one(sql_roles_funcionalidades.ADD, [
            obj.CodRol,
            obj.CodFuncionalidad,
          ]);
        }

        return { caso, objGrabado };
      })
      .then(({ caso, objGrabado }) => {
        switch (caso) {
          case 1:
            res.status(400).json({ respuesta: "Esa relación ya existe" });
            break;
          default:
            res.status(200).json({ objGrabado });
            break;
        }
      })
      .catch((miError) => {
        console.log(miError);
        res.status(400).json({
          respuesta: "Error al registrar la relación rol-funcionalidad",
        });
      });
  }
}

export default ServicioRolFuncionalidadCrear;
