import { Request, Response } from "express";
import ServicioTipoTelefonoConsulta from "../service/ServicioTipoTelefonoConsulta";

class ControladorTipoTelefonoConsulta extends ServicioTipoTelefonoConsulta {
  public obtenerTiposTelefono(req: Request, res: Response): void {
    ServicioTipoTelefonoConsulta.obtenerTodos(res);
  }
}

const controladorTipoTelefonoConsulta = new ControladorTipoTelefonoConsulta();
export default controladorTipoTelefonoConsulta;
