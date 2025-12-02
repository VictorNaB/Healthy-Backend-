import { Request, Response } from "express";
import Usuario from "../model/Usuario";
import ServicioUsuarioActualizar from "../service/ServicioUsuarioActualizar";

class ControladorUsuarioActualizar extends ServicioUsuarioActualizar {
  public actualizarUsuario(req: Request, res: Response): void {
    const objTemporal = new Usuario(
      req.body.codUsuario,
      req.body.nombres,
      req.body.apellidos,
      new Date(req.body.fechaNacimiento),
      req.body.genero,
      req.body.direccion,
      req.body.numeroTelefono,
      req.body.codTipoTelefono,
      req.body.codTipoDocumento,
      req.body.numeroDocumento,
      req.body.numeroLicencia,
      req.body.codRol
    );

    ServicioUsuarioActualizar.actualizarUsuario(objTemporal, res);
  }
}

const controladorUsuarioActualizar = new ControladorUsuarioActualizar();
export default controladorUsuarioActualizar;
