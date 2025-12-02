import { Request, Response } from "express";
import Acceso from "../model/Acceso";
import ServicioAccesoBorrar from "../service/ServicioAccesoBorrar";

class ControladorAccesoBorrar extends ServicioAccesoBorrar {
  public borrarAcceso(req: Request, res: Response): void {
    const codigo = Number(req.params.CodUsuario);
    const objTemporal = new Acceso(codigo, "", "");
    ServicioAccesoBorrar.borrar(objTemporal, res);
  }
}

const controladorAccesoBorrar = new ControladorAccesoBorrar();
export default controladorAccesoBorrar;
