import { Request, Response } from "express";
import MetodoPago from "../model/MetodoPago";
import ServicioMetodoPagoActualizar from "../service/ServicioMetodosPagoActualizar";

class ControladorMetodoPagoActualizar extends ServicioMetodoPagoActualizar {
  public actualizarMetodoPago(req: Request, res: Response): void {
    const objTemporal = new MetodoPago(0, "");

    objTemporal.CodMetodoPago = req.body.CodMetodoPago;
    objTemporal.Nombre = req.body.Nombre;

    ServicioMetodoPagoActualizar.actualizarMetodoPago(objTemporal, res);
  }
}

const controladorMetodoPagoActualizar = new ControladorMetodoPagoActualizar();
export default controladorMetodoPagoActualizar;
