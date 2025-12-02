import { Request, Response } from "express";
import TipoDocumento from "../model/TipoDocumento";
import ServicioTipoDocumentoCrear from "../service/ServicioTipoDocumentoCrear";

class ControladorTipoDocumentoCrear extends ServicioTipoDocumentoCrear {
  public crearTipoDocumento(req: Request, res: Response): void {
    const objTemporal = new TipoDocumento(0, "");

    objTemporal.Nombre = req.body.Nombre;

    ServicioTipoDocumentoCrear.grabarTipoDocumento(objTemporal, res);
  }
}

const controladorTipoDocumentoCrear = new ControladorTipoDocumentoCrear();
export default controladorTipoDocumentoCrear;
