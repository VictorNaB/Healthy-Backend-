import { Request, Response } from "express";
import ServicioMensajeConsulta from "../service/ServicioMensajeConsulta";

class ControladorMensajeConsultar extends ServicioMensajeConsulta {
  public consultarMensajes(req: Request, res: Response): void {
    ServicioMensajeConsulta.obtenerTodos(res);
  }
}

const controladorMensajeConsultar = new ControladorMensajeConsultar();
export default controladorMensajeConsultar;
