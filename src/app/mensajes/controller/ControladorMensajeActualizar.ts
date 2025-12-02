import { Request, Response } from "express";
import Mensaje from "../model/Mensajes";
import ServicioMensajeActualizar from "../service/ServicioMensajeActualizar";

class ControladorMensajeActualizar extends ServicioMensajeActualizar {
  public actualizarMensaje(req: Request, res: Response): void {
    const objTemporal = new Mensaje(0, 0, "", new Date(), 0, 0, "");

    objTemporal.CodMensaje = req.body.CodMensaje;
    objTemporal.CodCita = req.body.CodCita;
    objTemporal.CodRemitente = req.body.CodRemitente;
    objTemporal.CodDestinatario = req.body.CodDestinatario;
    objTemporal.Contenido = req.body.Contenido;
    objTemporal.FechaEnvio = req.body.FechaEnvio;
    objTemporal.Estado = req.body.Estado;

    ServicioMensajeActualizar.actualizarMensaje(objTemporal, res);
  }
}

const controladorMensajeActualizar = new ControladorMensajeActualizar();
export default controladorMensajeActualizar;
