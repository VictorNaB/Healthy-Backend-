import { Request, Response } from "express";
import ServicioHistorialClinicoConsulta from "../service/ServicioConsultarHistorialClinico";

class ControladorHistorialClinicoConsultar extends ServicioHistorialClinicoConsulta {
  public consultarHistoriales(req: Request, res: Response): void {
    ServicioHistorialClinicoConsulta.obtenerTodos(res);
  }
}

const controladorHistorialClinicoConsultar = new ControladorHistorialClinicoConsultar();
export default controladorHistorialClinicoConsultar;
