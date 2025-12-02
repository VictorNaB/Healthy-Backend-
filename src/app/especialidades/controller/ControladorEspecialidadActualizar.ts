import { Request, Response } from "express";
import Especialidad from "../model/Especialidades";
import ServicioEspecialidadActualizar from "../service/ServicioActualizarEspecialidad";

class ControladorEspecialidadActualizar extends ServicioEspecialidadActualizar {
  public actualizarEspecialidad(req: Request, res: Response): void {
    const objTemporal = new Especialidad(0, "");

    objTemporal.CodEspecialidad = req.body.CodEspecialidad;
    objTemporal.Nombre = req.body.Nombre;

    ServicioEspecialidadActualizar.actualizarEspecialidad(objTemporal, res);
  }
}

const controladorEspecialidadActualizar = new ControladorEspecialidadActualizar();
export default controladorEspecialidadActualizar;
