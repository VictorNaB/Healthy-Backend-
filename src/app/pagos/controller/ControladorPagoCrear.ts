import { Request, Response } from "express";
import Pago from "../model/Pago";
import ServicioPagosCrear from "../service/ServicioPagosCrear";

class ControladorPagosCrear extends ServicioPagosCrear {
  public grabarPago(req: Request, res: Response): void {
    const objTemporal = new Pago(0, 0, 0, 0, 0, new Date(), "");

    objTemporal.CodCita = req.body.CodCita;
    objTemporal.CodUsuario = req.body.CodUsuario;
    objTemporal.CodMetodoPago = req.body.CodMetodoPago;
    objTemporal.Monto = req.body.Monto;
    objTemporal.FechaPago = req.body.FechaPago;
    objTemporal.Comprobante = req.body.Comprobante;

    ServicioPagosCrear.grabarPago(objTemporal, res);
  }
}

const controladorPagosCrear = new ControladorPagosCrear();
export default controladorPagosCrear;
