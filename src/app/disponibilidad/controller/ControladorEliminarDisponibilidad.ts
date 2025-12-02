import { Request, Response } from "express";
import Disponibilidad from "../model/Disponibilidad";
import ServicioDisponibilidadBorrar from "../service/ServicioDisponibilidadBorrar";

class ControladorDisponibilidadEliminar extends ServicioDisponibilidadBorrar {
  public borrarDisponibilidad(req: Request, res: Response): void {
    const codigo = Number(req.params.CodDisponibilidad);
    const objTemporal = new Disponibilidad(codigo, 0, 0, "", "", new Date(), new Date(), false);

    ServicioDisponibilidadBorrar.borrar(objTemporal, res);
  }
}

const controladorDisponibilidadEliminar = new ControladorDisponibilidadEliminar();
export default controladorDisponibilidadEliminar;
