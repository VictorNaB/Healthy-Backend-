import { Request, Response } from "express";
import Disponibilidad from "../model/Disponibilidad";
import ServicioDisponibilidadActualizar from "../service/ServicioDisponibilidadActualizar";

class ControladorDisponibilidadActualizar extends ServicioDisponibilidadActualizar {
  public actualizarDisponibilidad(req: Request, res: Response): void {
    const objTemporal = new Disponibilidad(0, 0, 0, "", "", new Date(), new Date(), false);

    objTemporal.CodDisponibilidad = Number(req.body.CodDisponibilidad);
    objTemporal.CodEspecialista = req.body.CodEspecialista;
    objTemporal.DiaSemana = req.body.DiaSemana;
    objTemporal.HoraInicio = req.body.HoraInicio;
    objTemporal.HoraFin = req.body.HoraFin;
    objTemporal.FechaInicio = req.body.FechaInicio ? new Date(req.body.FechaInicio) : new Date();
    objTemporal.FechaFin = req.body.FechaFin ? new Date(req.body.FechaFin) : new Date();
    objTemporal.Recurrente = req.body.Recurrente === true || req.body.Recurrente === "true";

    ServicioDisponibilidadActualizar.actualizarDisponibilidad(objTemporal, res);
  }
}

const controladorDisponibilidadActualizar = new ControladorDisponibilidadActualizar();
export default controladorDisponibilidadActualizar;
