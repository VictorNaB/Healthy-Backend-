import { Request, Response } from "express";
import Encuesta from "../model/Encuestas";
import ServicioEncuestaCrear from "../service/ServicioEncuestaCrear";

class ControladorEncuestaCrear extends ServicioEncuestaCrear {
  public crearEncuesta(req: Request, res: Response): void {
    const objTemporal = new Encuesta(0, "", "", "");

    objTemporal.Nombre = req.body.Nombre;
    objTemporal.LinkEncuesta = req.body.LinkEncuesta;
    objTemporal.Descripcion = req.body.Descripcion;

    ServicioEncuestaCrear.grabarEncuesta(objTemporal, res);
  }
}

const controladorEncuestaCrear = new ControladorEncuestaCrear();
export default controladorEncuestaCrear;
