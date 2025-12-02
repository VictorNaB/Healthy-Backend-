import { Request, Response } from "express";
import ServicioTipoCitaConsulta from "../service/ServicioTipoCitaConsulta";

class ControladorTipoCitaConsulta extends ServicioTipoCitaConsulta {
  public obtenerTiposCita(req: Request, res: Response): void {
    ServicioTipoCitaConsulta.obtenerTodos(res);
  }
}

const controladorTipoCitaConsulta = new ControladorTipoCitaConsulta();
export default controladorTipoCitaConsulta;
