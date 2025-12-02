import { Request, Response } from "express";
import NotaSesion from "../model/NotaSesion";
import ServicioNotasSesionActualizar from "../service/ServicioNotasSesionActualizar";

class ControladorNotaSesionActualizar extends ServicioNotasSesionActualizar {
  public actualizarNotaSesion(req: Request, res: Response): void {
    const objTemporal = new NotaSesion(0, 0, 0, "", "", new Date());

    objTemporal.CodNota = req.body.CodNota;
    objTemporal.CodCita = req.body.CodCita;
    objTemporal.CodEspecialista = req.body.CodEspecialista;
    objTemporal.Resumen = req.body.Resumen;
    objTemporal.Recomendaciones = req.body.Recomendaciones;
    objTemporal.FechaRegistro = req.body.FechaRegistro;

    ServicioNotasSesionActualizar.actualizarNotasSesion(objTemporal, res);
  }
}

const controladorNotaSesionActualizar = new ControladorNotaSesionActualizar();
export default controladorNotaSesionActualizar;
