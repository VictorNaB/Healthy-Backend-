import { Request, Response } from "express";
import MetodoPago from "../model/MetodoPago";
import ServicioMetodoPagoBorrar from "../service/ServicioMetodoPagoBorrar";

class ControladorMetodoPagoBorrar extends ServicioMetodoPagoBorrar {
  public borrarMetodoPago(req: Request, res: Response): void {
    const objTemporal = new MetodoPago(0, "");

    objTemporal.CodMetodoPago = req.body.CodMetodoPago;

    ServicioMetodoPagoBorrar.borrar(objTemporal, res);
  }
}

const controladorMetodoPagoBorrar = new ControladorMetodoPagoBorrar();
export default controladorMetodoPagoBorrar;
