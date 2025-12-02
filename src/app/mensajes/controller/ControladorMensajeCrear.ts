import { Request, Response } from "express";
import Mensaje from "../model/Mensajes";
import ServicioMensajeCrear from "../service/ServicioCrearMensaje";

class ControladorMensajeCrear extends ServicioMensajeCrear {
  public crearMensaje(req: Request, res: Response): void {
    const objTemporal = new Mensaje(0, 0, "", new Date(), 0, 0, "");

    objTemporal.CodCita = req.body.CodCita;
    objTemporal.CodRemitente = req.body.CodRemitente;
    objTemporal.CodDestinatario = req.body.CodDestinatario;
    objTemporal.Contenido = req.body.Contenido;
    objTemporal.FechaEnvio = req.body.FechaEnvio;
    objTemporal.Estado = req.body.Estado;

    ServicioMensajeCrear.grabarMensaje(objTemporal, res);
  }
}

const controladorMensajeCrear = new ControladorMensajeCrear();
export default controladorMensajeCrear;
