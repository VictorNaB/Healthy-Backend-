import { Request, Response } from "express";
import ServicioDetalleTratamientoConsulta from "../service/ServicioDetalleTratamientoConsulta";

class ControladorDetalleTratamientoConsulta extends ServicioDetalleTratamientoConsulta {
  public obtenerDetalles(req: Request, res: Response): void {
    ServicioDetalleTratamientoConsulta.obtenerTodos(res);
  }
}

const controladorDetalleTratamientoConsulta = new ControladorDetalleTratamientoConsulta();
export default controladorDetalleTratamientoConsulta;
