import { Request, Response } from "express";
import ServicioCitaConsulta from "../service/ServicioCitaConsulta";

class ControladorCitaConsulta extends ServicioCitaConsulta {
  public obtenerCitas(req: Request, res: Response): void {
    ServicioCitaConsulta.obtenerTodos(res);
  }
}

const controladorCitaConsulta = new ControladorCitaConsulta();
export default controladorCitaConsulta;
