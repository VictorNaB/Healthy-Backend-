import { Request, Response } from "express";
import Pago from "../model/Pago";
import ServicioPagosActualizar from "../service/ServicioPagosActualizar";

class ControladorPagosActualizar extends ServicioPagosActualizar {
  public actualizarPago(req: Request, res: Response): void {
    const objTemporal = new Pago(0, 0, 0, 0, 0, new Date(), "");

    objTemporal.CodPago = req.body.CodPago;
    objTemporal.CodCita = req.body.CodCita;
    objTemporal.CodUsuario = req.body.CodUsuario;
    objTemporal.CodMetodoPago = req.body.CodMetodoPago;
    objTemporal.Monto = req.body.Monto;
    objTemporal.FechaPago = req.body.FechaPago;
    objTemporal.Comprobante = req.body.Comprobante;

    ServicioPagosActualizar.actualizarPago(objTemporal, res);
  }
}

const controladorPagosActualizar = new ControladorPagosActualizar();
export default controladorPagosActualizar;
