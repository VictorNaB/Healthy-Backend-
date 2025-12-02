import { Request, Response } from "express";
import Cita from "../model/Cita";
import ServicioCitaActualizar from "../service/ServicioCitaActualizar";

class ControladorCitaActualizar extends ServicioCitaActualizar {
  public actualizarCita(req: Request, res: Response): void {
    const objTemporal = new Cita(0, 0, 0, 0, new Date(), "", 0, new Date(), "", "");

    objTemporal.CodCita = Number(req.body.CodCita);
    objTemporal.CodPaciente = req.body.CodPaciente;
    objTemporal.CodEspecialista = req.body.CodEspecialista;
    objTemporal.CodTipoCita = req.body.CodTipoCita;
    objTemporal.CodTratamiento = req.body.CodTratamiento;
    objTemporal.FechaInicio = req.body.FechaInicio ? new Date(req.body.FechaInicio) : new Date();
    objTemporal.FechaFin = req.body.FechaFin ? new Date(req.body.FechaFin) : new Date();
    objTemporal.Estado = req.body.Estado;
    objTemporal.Motivo = req.body.Motivo;
    objTemporal.EnlaceVideollamada = req.body.EnlaceVideollamada;

    ServicioCitaActualizar.actualizarCita(objTemporal, res);
  }
}

const controladorCitaActualizar = new ControladorCitaActualizar();
export default controladorCitaActualizar;
