import { Request, Response } from "express";
import Tratamiento from "../model/Tratamiento";
import ServicioTratamientoBorrar from "../service/ServicioTratamientoBorrar.";

class ControladorTratamientoBorrar extends ServicioTratamientoBorrar {
  public borrarTratamiento(req: Request, res: Response): void {
    const objTemporal = new Tratamiento(0, 0, 0, 0, "", "", "", new Date(), new Date());

    objTemporal.CodTratamiento = req.body.CodTratamiento;

    ServicioTratamientoBorrar.borrar(objTemporal, res);
  }
}

const controladorTratamientoBorrar = new ControladorTratamientoBorrar();
export default controladorTratamientoBorrar;
