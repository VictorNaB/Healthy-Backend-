import { Request, Response } from "express";
import HistorialClinico from "../model/HistorialClinico";
import ServicioHistorialClinicoCrear from "../service/ServicioCrearHistorialClinico";

class ControladorHistorialClinicoCrear extends ServicioHistorialClinicoCrear {
  public crearHistorial(req: Request, res: Response): void {
    console.log(req.body);
    const objTemporal = new HistorialClinico(0, 0, "", 0, new Date());
    
    objTemporal.CodPaciente = req.body.CodPaciente;
    objTemporal.IdTratamiento = req.body.IdTratamiento;
    objTemporal.Diagnostico = req.body.Diagnostico;
    objTemporal.FechaRegistro = req.body.FechaRegistro;

    ServicioHistorialClinicoCrear.grabarHistorial(objTemporal, res);
  }
}

const controladorHistorialClinicoCrear = new ControladorHistorialClinicoCrear();
export default controladorHistorialClinicoCrear;
