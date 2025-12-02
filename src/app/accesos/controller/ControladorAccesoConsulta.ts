import { Request, Response } from "express";
import ServicioAccesoConsulta from "../service/ServicioAccesoConsulta";

class ControladorAccesoConsulta extends ServicioAccesoConsulta {
  public obtenerAccesos(req: Request, res: Response): void {
    ServicioAccesoConsulta.obtenerTodos(res);
  }
}

const controladorAccesoConsulta = new ControladorAccesoConsulta();
export default controladorAccesoConsulta;
