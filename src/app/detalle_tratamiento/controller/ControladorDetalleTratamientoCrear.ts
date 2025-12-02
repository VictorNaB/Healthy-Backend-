import { Request, Response } from "express";
import DetalleTratamiento from "../model/Detalle_tratamiento";
import ServicioDetalleTratamientoCrear from "../service/ServicioDetalleTratamientoCrear";

class ControladorDetalleTratamientoCrear extends ServicioDetalleTratamientoCrear {
  public crearDetalle(req: Request, res: Response): void {
    const objTemporal = new DetalleTratamiento(0, 0, "", "", "", "", new Date());

    objTemporal.CodTratamiento = req.body.CodTratamiento;
    objTemporal.TipoIntervencion = req.body.TipoIntervencion;
    objTemporal.Descripcion = req.body.Descripcion;
    objTemporal.Frecuencia = req.body.Frecuencia;
    objTemporal.Observaciones = req.body.Observaciones;
    objTemporal.FechaRegistro = req.body.FechaRegistro ? new Date(req.body.FechaRegistro) : new Date();

    ServicioDetalleTratamientoCrear.grabarDetalle(objTemporal, res);
  }
}

const controladorDetalleTratamientoCrear = new ControladorDetalleTratamientoCrear();
export default controladorDetalleTratamientoCrear;
