import { Response } from "express";
import pool from "../../../config/connection/dbConnections";
import UsuarioEspecialidad from "../model/Usuario_Especialidad";
import { sql_usuario_especialidad } from "../repository/Sql_UsuarioEspecialidad";

class ServicioUsuarioEspecialidadActualizar {
  protected static async actualizarRelacion(
    obj: UsuarioEspecialidad,
    res: Response
  ): Promise<any> {
    await pool
      .task(async (consulta) => {
        let caso = 1;
        let objActualizado: any;

        // Validar si ya existe la nueva combinación
        const existe = await consulta.one(sql_usuario_especialidad.HOW_MANY, [
          obj.CodUsuario,
          obj.CodEspecialidad,
        ]);

        if (existe.cantidad == 0) {
          caso = 2;
          objActualizado = await consulta.result(sql_usuario_especialidad.UPDATE, [
            obj.CodEspecialidad, // nuevo cod_especialidad
            obj.CodUsuario,      // cod_usuario
          ]);
        }

        return { caso, objActualizado };
      })
      .then(({ caso, objActualizado }) => {
        switch (caso) {
          case 1:
            res
              .status(400)
              .json({ respuesta: "Ya existe una relación igual registrada." });
            break;
          default:
            res.status(200).json({
              respuesta: "Relación usuario-especialidad actualizada correctamente.",
              detalle: objActualizado.rowCount,
            });
            break;
        }
      })
      .catch((error) => {
        console.error(error);
        res
          .status(400)
          .json({ respuesta: "Error al actualizar la relación." });
      });
  }
}

export default ServicioUsuarioEspecialidadActualizar;
