import { Request, Response } from "express";
import TipoDocumento from "../model/TipoDocumento";
import ServicioTipoDocumentoActualizar from "../service/ServicioTipoDocumentoActualizar";

class ControladorTipoDocumentoActualizar extends ServicioTipoDocumentoActualizar {
  public actualizarTipoDocumento(req: Request, res: Response): void {
    const objTemporal = new TipoDocumento(0, "");

    objTemporal.CodTipoDocumento = req.body.CodTipoDocumento;
    objTemporal.Nombre = req.body.Nombre;

    ServicioTipoDocumentoActualizar.actualizarTipoDocumento(objTemporal, res);
  }
}

const controladorTipoDocumentoActualizar = new ControladorTipoDocumentoActualizar();
export default controladorTipoDocumentoActualizar;
