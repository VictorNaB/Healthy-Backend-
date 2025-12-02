import { Request, Response } from "express";
import Pago from "../model/Pago";
import ServicioPagosBorrar from "../service/ServicioPagosBorrar";

class ControladorPagosBorrar extends ServicioPagosBorrar {
  public borrarPago(req: Request, res: Response): void {
    const objTemporal = new Pago(0, 0, 0, 0, 0, new Date(), "");

    objTemporal.CodPago = req.body.CodPago;

    ServicioPagosBorrar.borrar(objTemporal, res);
  }
}

const controladorPagosBorrar = new ControladorPagosBorrar();
export default controladorPagosBorrar;
