import { Request, Response } from "express";
import Cita from "../model/Cita";
import ServicioCitaBorrar from "../service/ServicioCitaBorrar";

class ControladorCitaEliminar extends ServicioCitaBorrar {
  public borrarCita(req: Request, res: Response): void {
    const codigo = Number(req.params.CodCita);
    const objTemporal = new Cita(codigo, 0, 0, 0, new Date(), "", 0, new Date(), "", "");
    ServicioCitaBorrar.borrar(objTemporal, res);
  }
}

const controladorCitaEliminar = new ControladorCitaEliminar();
export default controladorCitaEliminar;
