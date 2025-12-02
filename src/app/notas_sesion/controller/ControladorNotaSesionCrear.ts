import { Request, Response } from "express";
import NotaSesion from "../model/NotaSesion";
import ServicioNotaSesionCrear from "../service/ServicioNotaSesionCrear";

class ControladorNotaSesionCrear extends ServicioNotaSesionCrear {
  public crearNotaSesion(req: Request, res: Response): void {
    const objTemporal = new NotaSesion(0, 0, 0, "", "", new Date());

    objTemporal.CodCita = req.body.CodCita;
    objTemporal.CodEspecialista = req.body.CodEspecialista;
    objTemporal.Resumen = req.body.Resumen;
    objTemporal.Recomendaciones = req.body.Recomendaciones;
    objTemporal.FechaRegistro = req.body.FechaRegistro;

    ServicioNotaSesionCrear.grabarNotaSesion(objTemporal, res);
  }
}

const controladorNotaSesionCrear = new ControladorNotaSesionCrear();
export default controladorNotaSesionCrear;
