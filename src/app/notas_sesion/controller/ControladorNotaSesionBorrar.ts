import { Request, Response } from "express";
import NotaSesion from "../model/NotaSesion";
import ServicioNotaSesionBorrar from "../service/ServicioNotaSesionBorrar";

class ControladorNotaSesionBorrar extends ServicioNotaSesionBorrar {
  public borrarNotaSesion(req: Request, res: Response): void {
    const objTemporal = new NotaSesion(0, 0, 0, "", "", new Date());

    objTemporal.CodNota = req.body.CodNota;

    ServicioNotaSesionBorrar.borrar(objTemporal, res);
  }
}

const controladorNotaSesionBorrar = new ControladorNotaSesionBorrar();
export default controladorNotaSesionBorrar;
