import { Request, Response } from "express";
import ServicioPagosConsulta from "../service/ServicioPagoConsulta";

class ControladorPagosConsulta extends ServicioPagosConsulta {
  public obtenerPagos(_req: Request, res: Response): void {
    ServicioPagosConsulta.obtenerTodos(res);
  }
}

const controladorPagosConsulta = new ControladorPagosConsulta();
export default controladorPagosConsulta;
