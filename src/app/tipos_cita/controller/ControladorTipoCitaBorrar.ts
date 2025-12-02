import { Request, Response } from "express";
import TipoCita from "../model/TipoCita";
import ServicioTipoCitaBorrar from "../service/ServicioTipoCitaBorrar";

class ControladorTipoCitaBorrar extends ServicioTipoCitaBorrar {
  public borrarTipoCita(req: Request, res: Response): void {
    const objTemporal = new TipoCita(0, "");

    objTemporal.CodTipoCita = req.body.CodTipoCita;

    ServicioTipoCitaBorrar.borrar(objTemporal, res);
  }
}

const controladorTipoCitaBorrar = new ControladorTipoCitaBorrar();
export default controladorTipoCitaBorrar;
