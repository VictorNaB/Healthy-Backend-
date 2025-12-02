import { Request, Response } from "express";
import ServicioUsuarioConsulta from "../service/ServicioUsuarioConsulta";

class ControladorUsuarioConsulta extends ServicioUsuarioConsulta {
  public obtenerTodos(req: Request, res: Response): void {
    ServicioUsuarioConsulta.obtenerTodos(res);
  }

  public obtenerPorId(req: Request, res: Response): void {
    const codUsuario = parseInt(req.params.codUsuario);
    ServicioUsuarioConsulta.obtenerPorId(codUsuario, res);
  }
}

const controladorUsuarioConsulta = new ControladorUsuarioConsulta();
export default controladorUsuarioConsulta;
