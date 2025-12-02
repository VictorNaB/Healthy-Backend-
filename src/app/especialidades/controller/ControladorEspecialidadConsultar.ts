import { Request, Response } from "express";
import ServicioEspecialidadConsulta from "../service/ServicioEspecialidadConsulta";

class ControladorEspecialidadConsultar extends ServicioEspecialidadConsulta {
  public consultarEspecialidades(req: Request, res: Response): void {
    ServicioEspecialidadConsulta.obtenerTodas(res);
  }
}

const controladorEspecialidadConsultar = new ControladorEspecialidadConsultar();
export default controladorEspecialidadConsultar;
