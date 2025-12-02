import { Request, Response } from "express";
import ServicioMetodoPagoConsulta from "../service/ServicioMetodoPagoConsulta";

class ControladorMetodoPagoConsultar extends ServicioMetodoPagoConsulta {
  public consultarMetodosPago(req: Request, res: Response): void {
    ServicioMetodoPagoConsulta.obtenerTodos(res);
  }
}

const controladorMetodoPagoConsultar = new ControladorMetodoPagoConsultar();
export default controladorMetodoPagoConsultar;
