import { Request, Response } from "express";
import Acceso from "../model/Acceso";
import ServicioAccesoActualizar from "../service/ServicioAccesoActualizar";

class ControladorAccesoActualizar extends ServicioAccesoActualizar {
  public actualizarAcceso(req: Request, res: Response): void {
    const objTemporal = new Acceso(0, "", "");

    objTemporal.CodUsuario = req.body.CodUsuario;
    objTemporal.CorreoAcceso = req.body.CorreoAcceso;
    objTemporal.ContrasenaAcceso = req.body.ContrasenaAcceso;

    ServicioAccesoActualizar.actualizarAcceso(objTemporal, res);
  }
}

const controladorAccesoActualizar = new ControladorAccesoActualizar();
export default controladorAccesoActualizar;
