import { Request, Response } from "express";
import UsuarioEspecialidad from "../model/Usuario_Especialidad";
import ServicioUsuarioEspecialidadActualizar from "../service/ServicioUsuarioEspecialidadActualizar";

class ControladorUsuarioEspecialidadActualizar extends ServicioUsuarioEspecialidadActualizar {
  public actualizarRelacion(req: Request, res: Response): void {
    const objTemporal = new UsuarioEspecialidad(0, 0);

    objTemporal.CodUsuario = req.body.CodUsuario;
    objTemporal.CodEspecialidad = req.body.CodEspecialidad;

    ServicioUsuarioEspecialidadActualizar.actualizarRelacion(objTemporal, res);
  }
}

const controladorUsuarioEspecialidadActualizar = new ControladorUsuarioEspecialidadActualizar();
export default controladorUsuarioEspecialidadActualizar;
