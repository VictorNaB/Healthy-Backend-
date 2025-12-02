import { Request, Response } from "express";
import ServicioNotaSesionConsulta from "../service/ServicioNotasSesionConsulta";

class ControladorNotaSesionConsultar extends ServicioNotaSesionConsulta {
  public consultarNotasSesion(req: Request, res: Response): void {
    ServicioNotaSesionConsulta.obtenerTodas(res);
  }
}

const controladorNotaSesionConsultar = new ControladorNotaSesionConsultar();
export default controladorNotaSesionConsultar;
