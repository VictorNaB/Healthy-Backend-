import { Request, Response } from "express";
import TipoTelefono from "../model/TipoTelefono";
import ServicioTipoTelefonoActualizar from "../service/ServicioTipoTelefonoActualizar";

class ControladorTipoTelefonoActualizar extends ServicioTipoTelefonoActualizar {
  public actualizarTipoTelefono(req: Request, res: Response): void {
    const objTemporal = new TipoTelefono(0, "");

    objTemporal.CodTipoTelefono = req.body.CodTipoTelefono;
    objTemporal.Nombre = req.body.Nombre;

    ServicioTipoTelefonoActualizar.actualizarTipoTelefono(objTemporal, res);
  }
}

const controladorTipoTelefonoActualizar = new ControladorTipoTelefonoActualizar();
export default controladorTipoTelefonoActualizar;
