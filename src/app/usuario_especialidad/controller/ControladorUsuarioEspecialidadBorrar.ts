import { Request, Response } from "express";
import UsuarioEspecialidad from "../model/Usuario_Especialidad";
import ServicioUsuarioEspecialidadBorrar from "../service/ServicioUsuarioEspecialidadBorrar";

class ControladorUsuarioEspecialidadBorrar extends ServicioUsuarioEspecialidadBorrar {
  public borrarRelacion(req: Request, res: Response): void {
    const objTemporal = new UsuarioEspecialidad(0, 0);

    objTemporal.CodUsuario = req.body.CodUsuario;
    objTemporal.CodEspecialidad = req.body.CodEspecialidad;

    ServicioUsuarioEspecialidadBorrar.borrar(objTemporal, res);
  }
}

const controladorUsuarioEspecialidadBorrar = new ControladorUsuarioEspecialidadBorrar();
export default controladorUsuarioEspecialidadBorrar;
