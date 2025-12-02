import { Request, Response } from "express";
import HistorialClinico from "../model/HistorialClinico";
import ServicioHistorialClinicoActualizar from "../service/ServicioActualizarHistorialClinico";

class ControladorHistorialClinicoActualizar extends ServicioHistorialClinicoActualizar {
  public actualizarHistorial(req: Request, res: Response): void {
    const objTemporal = new HistorialClinico(0, 0, "", 0, new Date());

    objTemporal.CodHistorial = req.body.CodHistorial;
    objTemporal.CodPaciente = req.body.CodPaciente;
    objTemporal.IdTratamiento = req.body.IdTratamiento;
    objTemporal.Diagnostico = req.body.Diagnostico;
    objTemporal.FechaRegistro = req.body.FechaRegistro;

    ServicioHistorialClinicoActualizar.actualizarHistorial(objTemporal, res);
  }
}

const controladorHistorialClinicoActualizar = new ControladorHistorialClinicoActualizar();
export default controladorHistorialClinicoActualizar;
