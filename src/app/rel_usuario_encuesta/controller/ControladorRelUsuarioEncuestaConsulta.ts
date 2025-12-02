import { Request, Response } from "express";
import ServicioRelUsuarioEncuestaConsulta from "../service/ServicioConsultarRelUsuarioEncuesta";

class ControladorRelUsuarioEncuestaConsulta extends ServicioRelUsuarioEncuestaConsulta {
  public obtenerRelaciones(_req: Request, res: Response): void {
    ServicioRelUsuarioEncuestaConsulta.obtenerTodos(res);
  }
}

const controladorRelUsuarioEncuestaConsulta = new ControladorRelUsuarioEncuestaConsulta();
export default controladorRelUsuarioEncuestaConsulta;
