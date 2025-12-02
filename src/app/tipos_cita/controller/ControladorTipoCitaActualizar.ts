import { Request, Response } from "express";
import TipoCita from "../model/TipoCita";
import ServicioTipoCitaActualizar from "../service/ServicioTipoCitaActualizar";

class ControladorTipoCitaActualizar extends ServicioTipoCitaActualizar {
  public actualizarTipoCita(req: Request, res: Response): void {
    const objTemporal = new TipoCita(0, "");

    objTemporal.CodTipoCita = req.body.CodTipoCita;
    objTemporal.Nombre = req.body.Nombre;

    ServicioTipoCitaActualizar.actualizarTipoCita(objTemporal, res);
  }
}

const controladorTipoCitaActualizar = new ControladorTipoCitaActualizar();
export default controladorTipoCitaActualizar;
