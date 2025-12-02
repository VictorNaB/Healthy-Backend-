import { Request, Response } from "express";
import DetalleTratamiento from "../model/Detalle_tratamiento";
import ServicioDetalleTratamientoActualizar from "../service/ServicioDetallerTratamientoActualizar";

class ControladorDetalleTratamientoActualizar extends ServicioDetalleTratamientoActualizar {
  public actualizarDetalle(req: Request, res: Response): void {
    const objTemporal = new DetalleTratamiento(0, 0, "", "", "", "", new Date());

    objTemporal.CodDetalle = Number(req.body.CodDetalle);
    objTemporal.CodTratamiento = req.body.CodTratamiento;
    objTemporal.TipoIntervencion = req.body.TipoIntervencion;
    objTemporal.Descripcion = req.body.Descripcion;
    objTemporal.Frecuencia = req.body.Frecuencia;
    objTemporal.Observaciones = req.body.Observaciones;
    objTemporal.FechaRegistro = req.body.FechaRegistro ? new Date(req.body.FechaRegistro) : new Date();

    ServicioDetalleTratamientoActualizar.actualizarDetalle(objTemporal, res);
  }
}

const controladorDetalleTratamientoActualizar = new ControladorDetalleTratamientoActualizar();
export default controladorDetalleTratamientoActualizar;
