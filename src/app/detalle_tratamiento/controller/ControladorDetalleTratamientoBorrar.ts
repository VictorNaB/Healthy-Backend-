import { Request, Response } from "express";
import DetalleTratamiento from "../model/Detalle_tratamiento";
import ServicioDetalleTratamientoBorrar from "../service/ServicioDetalleTratamientoBorrar";

class ControladorDetalleTratamientoEliminar extends ServicioDetalleTratamientoBorrar {
  public borrarDetalle(req: Request, res: Response): void {
    const codigo = Number(req.params.CodDetalle);
    const objTemporal = new DetalleTratamiento(codigo, 0, "", "", "", "", new Date());

    ServicioDetalleTratamientoBorrar.borrar(objTemporal, res);
  }
}

const controladorDetalleTratamientoEliminar = new ControladorDetalleTratamientoEliminar();
export default controladorDetalleTratamientoEliminar;
