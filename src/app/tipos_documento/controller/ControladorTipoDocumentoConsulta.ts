import { Request, Response } from "express";
import ServicioTipoDocumentoConsulta from "../service/ServicioConsultarTipoDocumento";

class ControladorTipoDocumentoConsulta extends ServicioTipoDocumentoConsulta {
  public obtenerTiposDocumento(req: Request, res: Response): void {
    ServicioTipoDocumentoConsulta.obtenerTodos(res);
  }
}

const controladorTipoDocumentoConsulta = new ControladorTipoDocumentoConsulta();
export default controladorTipoDocumentoConsulta;
