import { Request, Response } from "express";
import MetodoPago from "../model/MetodoPago";
import ServicioMetodoPagoCrear from "../service/ServicioMetodoPagoCrear";

class ControladorMetodoPagoCrear extends ServicioMetodoPagoCrear {
  public crearMetodoPago(req: Request, res: Response): void {
    const objTemporal = new MetodoPago(0, "");

    objTemporal.Nombre = req.body.Nombre;

    ServicioMetodoPagoCrear.grabarMetodoPago(objTemporal, res);
  }
}

const controladorMetodoPagoCrear = new ControladorMetodoPagoCrear();
export default controladorMetodoPagoCrear;
