import { Request, Response } from "express";
import ServicioTratamientoConsulta from "../service/ServicioTratamientosConsulta";

class ControladorTratamientoConsultar extends ServicioTratamientoConsulta {
  public consultarTratamientos(req: Request, res: Response): void {
    ServicioTratamientoConsulta.obtenerTodos(res);
  }
}

const controladorTratamientoConsultar = new ControladorTratamientoConsultar();
export default controladorTratamientoConsultar;
