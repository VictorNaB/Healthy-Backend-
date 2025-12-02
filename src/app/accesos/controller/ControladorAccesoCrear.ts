import { Request, Response } from "express";
import Acceso from "../model/Acceso";
import ServicioAccesoCrear from "../service/ServicioCrearAcceso";

class ControladorAccesoCrear extends ServicioAccesoCrear {
  public crearAcceso(req: Request, res: Response): void {
    const objTemporal = new Acceso(0, "", "");

    objTemporal.CodUsuario = req.body.CodUsuario;
    objTemporal.CorreoAcceso = req.body.CorreoAcceso;
    objTemporal.ContrasenaAcceso = req.body.ContrasenaAcceso;

    ServicioAccesoCrear.grabarAcceso(objTemporal, res);
  }
}

const controladorAccesoCrear = new ControladorAccesoCrear();
export default controladorAccesoCrear;
