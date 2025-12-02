import { Request, Response } from "express";
import Especialidad from "../model/Especialidades";
import ServicioEspecialidadCrear from "../service/ServicioEspecialidadCrear";

class ControladorEspecialidadCrear extends ServicioEspecialidadCrear {
  public crearEspecialidad(req: Request, res: Response): void {
    const objTemporal = new Especialidad(0, "");

    objTemporal.Nombre = req.body.Nombre;

    ServicioEspecialidadCrear.grabarEspecialidad(objTemporal, res);
  }
}

const controladorEspecialidadCrear = new ControladorEspecialidadCrear();
export default controladorEspecialidadCrear;
