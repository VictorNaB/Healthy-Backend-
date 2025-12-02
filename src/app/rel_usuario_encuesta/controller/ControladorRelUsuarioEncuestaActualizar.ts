import { Request, Response } from "express";
import RelUsuarioEncuesta from "../model/RelUsuarioEncuesta";
import ServicioRelUsuarioEncuestaActualizar from "../service/ServicioActualizarRelUsuarioEncuesta";

class ControladorRelUsuarioEncuestaActualizar extends ServicioRelUsuarioEncuestaActualizar {
  public actualizarRelacion(req: Request, res: Response): void {
    const objTemporal = new RelUsuarioEncuesta(0, 0);

    objTemporal.CodUsuario = req.body.CodUsuario;
    objTemporal.CodEncuesta = req.body.CodEncuesta;

    ServicioRelUsuarioEncuestaActualizar.actualizarRelacion(objTemporal, res);
  }
}

const controladorRelUsuarioEncuestaActualizar = new ControladorRelUsuarioEncuestaActualizar();
export default controladorRelUsuarioEncuestaActualizar;
