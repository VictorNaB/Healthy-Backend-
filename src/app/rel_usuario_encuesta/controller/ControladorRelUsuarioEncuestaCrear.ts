import { Request, Response } from "express";
import RelUsuarioEncuesta from "../model/RelUsuarioEncuesta";
import ServicioRelUsuarioEncuestaCrear from "../service/ServicioRelUsuarioEncuestaCrear";

class ControladorRelUsuarioEncuestaCrear extends ServicioRelUsuarioEncuestaCrear {
  public grabarRelacion(req: Request, res: Response): void {
    const objTemporal = new RelUsuarioEncuesta(0, 0);

    objTemporal.CodUsuario = req.body.CodUsuario;
    objTemporal.CodEncuesta = req.body.CodEncuesta;

    ServicioRelUsuarioEncuestaCrear.grabarRelacion(objTemporal, res);
  }
}

const controladorRelUsuarioEncuestaCrear = new ControladorRelUsuarioEncuestaCrear();
export default controladorRelUsuarioEncuestaCrear;
