import { Request, Response } from "express";
import Especialidad from "../model/Especialidades";
import ServicioEspecialidadBorrar from "../service/ServicioEliminarEspecialidad";

class ControladorEspecialidadBorrar extends ServicioEspecialidadBorrar {
  public borrarEspecialidad(req: Request, res: Response): void {
    const objTemporal = new Especialidad(0, "");
    objTemporal.CodEspecialidad = req.body.CodEspecialidad;

    ServicioEspecialidadBorrar.borrar(objTemporal, res);
  }
}

const controladorEspecialidadBorrar = new ControladorEspecialidadBorrar();
export default controladorEspecialidadBorrar;
