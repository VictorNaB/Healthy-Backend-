import { Request, Response } from "express";
import Encuesta from "../model/Encuestas";
import ServicioEncuestaActualizar from "../service/ServicioEncuestaActualizar";

class ControladorEncuestaActualizar extends ServicioEncuestaActualizar {
  public actualizarEncuesta(req: Request, res: Response): void {
    const objTemporal = new Encuesta(0, "", "", "");

    objTemporal.CodEncuesta = req.body.CodEncuesta;
    objTemporal.Nombre = req.body.Nombre;
    objTemporal.LinkEncuesta = req.body.LinkEncuesta;
    objTemporal.Descripcion = req.body.Descripcion;

    ServicioEncuestaActualizar.actualizarEncuesta(objTemporal, res);
  }
}

const controladorEncuestaActualizar = new ControladorEncuestaActualizar();
export default controladorEncuestaActualizar;
