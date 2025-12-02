import { Request, Response } from "express";
import Encuesta from "../model/Encuestas";
import ServicioBorrarEncuesta from "../service/ServicioBorrarEncuesta";

class ControladorEncuestaBorrar extends ServicioBorrarEncuesta {
  public borrarEncuesta(req: Request, res: Response): void {
    const objTemporal = new Encuesta(0, "", "", "");
    objTemporal.CodEncuesta = req.body.CodEncuesta;

    ServicioBorrarEncuesta.borrar(objTemporal, res);
  }
}

const controladorEncuestaBorrar = new ControladorEncuestaBorrar();
export default controladorEncuestaBorrar;
