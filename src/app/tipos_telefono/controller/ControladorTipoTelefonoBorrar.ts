import { Request, Response } from "express";
import TipoTelefono from "../model/TipoTelefono";
import ServicioTipoTelefonoBorrar from "../service/ServicioTipoTelefonoBorrar";

class ControladorTipoTelefonoBorrar extends ServicioTipoTelefonoBorrar {
  public borrarTipoTelefono(req: Request, res: Response): void {
    const objTemporal = new TipoTelefono(0, "");

    objTemporal.CodTipoTelefono = req.body.CodTipoTelefono;

    ServicioTipoTelefonoBorrar.borrar(objTemporal, res);
  }
}

const controladorTipoTelefonoBorrar = new ControladorTipoTelefonoBorrar();
export default controladorTipoTelefonoBorrar;
