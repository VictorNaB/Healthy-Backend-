import { Request, Response } from "express";
import ServicioUsuarioEspecialidadConsulta from "../service/ServicioUsuarioEspecialidadConsulta";

class ControladorUsuarioEspecialidadConsultar extends ServicioUsuarioEspecialidadConsulta {
  public consultarRelaciones(req: Request, res: Response): void {
    ServicioUsuarioEspecialidadConsulta.obtenerTodos(res);
  }
}

const controladorUsuarioEspecialidadConsultar = new ControladorUsuarioEspecialidadConsultar();
export default controladorUsuarioEspecialidadConsultar;
