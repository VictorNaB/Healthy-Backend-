import { Request, Response } from "express";
import Disponibilidad from "../model/Disponibilidad";
import ServicioDisponibilidadCrear from "../service/ServicioDisponibilidadCrear";

class ControladorDisponibilidadCrear extends ServicioDisponibilidadCrear {
  public crearDisponibilidad(req: Request, res: Response): void {
    const objTemporal = new Disponibilidad(0, 0, 0, "", "", new Date(), new Date(), false);

    objTemporal.CodEspecialista = req.body.CodEspecialista;
    objTemporal.DiaSemana = req.body.DiaSemana;
    objTemporal.HoraInicio = req.body.HoraInicio;
    objTemporal.HoraFin = req.body.HoraFin;
    objTemporal.FechaInicio = req.body.FechaInicio ? new Date(req.body.FechaInicio) : new Date();
    objTemporal.FechaFin = req.body.FechaFin ? new Date(req.body.FechaFin) : new Date();
    objTemporal.Recurrente = req.body.Recurrente === true || req.body.Recurrente === "true";

    ServicioDisponibilidadCrear.grabarDisponibilidad(objTemporal, res);
  }
}

const controladorDisponibilidadCrear = new ControladorDisponibilidadCrear();
export default controladorDisponibilidadCrear;
