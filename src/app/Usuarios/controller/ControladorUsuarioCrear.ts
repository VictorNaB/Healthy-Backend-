import { Request, Response } from "express";
import Usuario from "../model/Usuario";
import ServicioUsuarioCrear from "../service/ServicioUsuarioCrear";

class ControladorUsuarioCrear extends ServicioUsuarioCrear {
  public crearUsuario(req: Request, res: Response): void {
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

    ServicioUsuarioCrear.crearUsuario(objTemporal, res);
  }
}

const controladorUsuarioCrear = new ControladorUsuarioCrear();
export default controladorUsuarioCrear;
