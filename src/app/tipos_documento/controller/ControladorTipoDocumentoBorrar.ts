import { Request, Response } from "express";
import TipoDocumento from "../model/TipoDocumento";
import ServicioTipoDocumentoBorrar from "../service/ServicioTipoDocumentoBorrar";

class ControladorTipoDocumentoBorrar extends ServicioTipoDocumentoBorrar {
  public borrarTipoDocumento(req: Request, res: Response): void {
    const objTemporal = new TipoDocumento(0, "");

    objTemporal.CodTipoDocumento = req.body.CodTipoDocumento;

    ServicioTipoDocumentoBorrar.borrar(objTemporal, res);
  }
}

const controladorTipoDocumentoBorrar = new ControladorTipoDocumentoBorrar();
export default controladorTipoDocumentoBorrar;
