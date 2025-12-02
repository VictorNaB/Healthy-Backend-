import { Request, Response } from "express";
import Tratamiento from "../model/Tratamiento";
import ServicioTratamientoCrear from "../service/ServicioTratamientoCrear";

class ControladorTratamientoCrear extends ServicioTratamientoCrear {
  public crearTratamiento(req: Request, res: Response): void {
    const objTemporal = new Tratamiento(0, 0, 0, 0, "", "", "", new Date(), new Date());

    objTemporal.CodPaciente = req.body.CodPaciente;
    objTemporal.CodEspecialista = req.body.CodEspecialista;
    objTemporal.CodHistorial = req.body.CodHistorial;
    objTemporal.DiagnosticoAsociado = req.body.DiagnosticoAsociado;
    objTemporal.Objetivos = req.body.Objetivos;
    objTemporal.Estado = req.body.Estado;
    objTemporal.FechaInicio = req.body.FechaInicio;
    objTemporal.FechaFin = req.body.FechaFin;

    ServicioTratamientoCrear.grabarTratamiento(objTemporal, res);
  }
}

const controladorTratamientoCrear = new ControladorTratamientoCrear();
export default controladorTratamientoCrear;
