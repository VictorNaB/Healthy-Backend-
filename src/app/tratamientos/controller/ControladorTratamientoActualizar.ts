import { Request, Response } from "express";
import Tratamiento from "../model/Tratamiento";
import ServicioTratamientoActualizar from "../service/ServicioTratamientoActualizar";

class ControladorTratamientoActualizar extends ServicioTratamientoActualizar {
  public actualizarTratamiento(req: Request, res: Response): void {
    const objTemporal = new Tratamiento(0, 0, 0, 0, "", "", "", new Date(), new Date());

    objTemporal.CodTratamiento = req.body.CodTratamiento;
    objTemporal.CodPaciente = req.body.CodPaciente;
    objTemporal.CodEspecialista = req.body.CodEspecialista;
    objTemporal.CodHistorial = req.body.CodHistorial;
    objTemporal.DiagnosticoAsociado = req.body.DiagnosticoAsociado;
    objTemporal.Objetivos = req.body.Objetivos;
    objTemporal.Estado = req.body.Estado;
    objTemporal.FechaInicio = req.body.FechaInicio;
    objTemporal.FechaFin = req.body.FechaFin;

    ServicioTratamientoActualizar.actualizarTratamiento(objTemporal, res);
  }
}

const controladorTratamientoActualizar = new ControladorTratamientoActualizar();
export default controladorTratamientoActualizar;
