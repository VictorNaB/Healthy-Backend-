import { Request, Response } from "express";
import ServicioDisponibilidadConsulta from "../service/ServicioConsultaDisponibilidad";

class ControladorDisponibilidadConsulta extends ServicioDisponibilidadConsulta {
  public obtenerDisponibilidades(req: Request, res: Response): void {
    ServicioDisponibilidadConsulta.obtenerTodas(res);
  }
}

const controladorDisponibilidadConsulta = new ControladorDisponibilidadConsulta();
export default controladorDisponibilidadConsulta;
