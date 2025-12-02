import { Request, Response } from "express";
import UsuarioEspecialidad from "../model/Usuario_Especialidad";
import ServicioUsuarioEspecialidadCrear from "../service/ServicioUsuarioEspecialidadCrear";

class ControladorUsuarioEspecialidadCrear extends ServicioUsuarioEspecialidadCrear {
  public crearRelacion(req: Request, res: Response): void {
    const objTemporal = new UsuarioEspecialidad(0, 0);

    objTemporal.CodUsuario = req.body.CodUsuario;
    objTemporal.CodEspecialidad = req.body.CodEspecialidad;

    ServicioUsuarioEspecialidadCrear.grabarRelacion(objTemporal, res);
  }
}

const controladorUsuarioEspecialidadCrear = new ControladorUsuarioEspecialidadCrear();
export default controladorUsuarioEspecialidadCrear;
