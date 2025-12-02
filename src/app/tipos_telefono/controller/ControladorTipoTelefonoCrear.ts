import { Request, Response } from "express";
import TipoTelefono from "../model/TipoTelefono";
import ServicioTipoTelefonoCrear from "../service/ServicioTipoTelefonoCrear";

class ControladorTipoTelefonoCrear extends ServicioTipoTelefonoCrear {
  public crearTipoTelefono(req: Request, res: Response): void {
    const objTemporal = new TipoTelefono(0, "");

    objTemporal.Nombre = req.body.Nombre;

    ServicioTipoTelefonoCrear.grabarTipoTelefono(objTemporal, res);
  }
}

const controladorTipoTelefonoCrear = new ControladorTipoTelefonoCrear();
export default controladorTipoTelefonoCrear;
