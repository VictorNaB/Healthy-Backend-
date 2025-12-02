import { Request, Response } from "express";
import ServicioRolFuncionalidadConsulta from "../service/ServicioConsultarRolFuncionalidad";

class ControladorRolFuncionalidadConsulta extends ServicioRolFuncionalidadConsulta {
  public obtenerTodos(req: Request, res: Response): void {
    ServicioRolFuncionalidadConsulta.obtenerTodos(res);
  }
}

const controladorRolFuncionalidadConsulta = new ControladorRolFuncionalidadConsulta();
export default controladorRolFuncionalidadConsulta;
