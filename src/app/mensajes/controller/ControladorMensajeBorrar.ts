import { Request, Response } from "express";
import Mensaje from "../model/Mensajes";
import ServicioMensajeBorrar from "../service/ServicioMensajeBorrar";

class ControladorMensajeBorrar extends ServicioMensajeBorrar {
  public borrarMensaje(req: Request, res: Response): void {
    const objTemporal = new Mensaje(0, 0, "", new Date(), 0, 0, "");
    objTemporal.CodMensaje = req.body.CodMensaje;

    ServicioMensajeBorrar.borrar(objTemporal, res);
  }
}

const controladorMensajeBorrar = new ControladorMensajeBorrar();
export default controladorMensajeBorrar;
