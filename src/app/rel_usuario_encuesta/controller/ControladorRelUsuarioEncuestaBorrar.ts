import { Request, Response } from "express";
import RelUsuarioEncuesta from "../model/RelUsuarioEncuesta";
import ServicioRelUsuarioEncuestaBorrar from "../service/ServicioBorrarRelUsuarioEncuesta";

class ControladorRelUsuarioEncuestaBorrar extends ServicioRelUsuarioEncuestaBorrar {
  public borrarRelacion(req: Request, res: Response): void {
    const objTemporal = new RelUsuarioEncuesta(0, 0);

    objTemporal.CodUsuario = req.body.CodUsuario;
    objTemporal.CodEncuesta = req.body.CodEncuesta;

    ServicioRelUsuarioEncuestaBorrar.borrarRelacion(objTemporal, res);
  }
}

const controladorRelUsuarioEncuestaBorrar = new ControladorRelUsuarioEncuestaBorrar();
export default controladorRelUsuarioEncuestaBorrar;
