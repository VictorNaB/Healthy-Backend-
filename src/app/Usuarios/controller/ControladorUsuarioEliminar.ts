import { Request, Response } from "express";
import Usuario from "../model/Usuario";
import ServicioUsuarioEliminar from "../service/ServicioEliminarUsuario";

class ControladorUsuarioEliminar extends ServicioUsuarioEliminar {
  public eliminarUsuario(req: Request, res: Response): void {
    const objTemporal = new Usuario(
      req.body.codUsuario,
      "",
      "",
      new Date(),
      "",
      "",
      "",
      0,
      0,
      "",
      "",
      0
    );

    ServicioUsuarioEliminar.eliminarUsuario(objTemporal, res);
  }
}

const controladorUsuarioEliminar = new ControladorUsuarioEliminar();
export default controladorUsuarioEliminar;
