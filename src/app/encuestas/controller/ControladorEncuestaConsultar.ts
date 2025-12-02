import { Request, Response } from "express";
import ServicioEncuestaConsulta from "../service/ServicioEncuestaConsulta";

class ControladorEncuestaConsultar extends ServicioEncuestaConsulta {
  public consultarEncuestas(req: Request, res: Response): void {
    ServicioEncuestaConsulta.obtenerTodas(res);
  }
}

const controladorEncuestaConsultar = new ControladorEncuestaConsultar();
export default controladorEncuestaConsultar;
