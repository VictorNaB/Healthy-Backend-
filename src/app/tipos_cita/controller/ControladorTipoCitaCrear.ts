import { Request, Response } from "express";
import TipoCita from "../model/TipoCita";
import ServicioTipoCitaCrear from "../service/ServicioTipoCitaCrear";

class ControladorTipoCitaCrear extends ServicioTipoCitaCrear {
  public crearTipoCita(req: Request, res: Response): void {
    const objTemporal = new TipoCita(0, "");

    objTemporal.Nombre = req.body.Nombre;

    ServicioTipoCitaCrear.grabarTipoCita(objTemporal, res);
  }
}

const controladorTipoCitaCrear = new ControladorTipoCitaCrear();
export default controladorTipoCitaCrear;
