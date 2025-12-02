import { Request, Response } from "express";
import HistorialClinico from "../model/HistorialClinico";
import ServicioHistorialClinicoBorrar from "../service/ServicioBorrarHistorialClinico";

class ControladorHistorialClinicoBorrar extends ServicioHistorialClinicoBorrar {
  public borrarHistorial(req: Request, res: Response): void {
    const objTemporal = new HistorialClinico(0, 0, "", 0, new Date());
    objTemporal.CodHistorial = req.body.CodHistorial;

    ServicioHistorialClinicoBorrar.borrar(objTemporal, res);
  }
}

const controladorHistorialClinicoBorrar = new ControladorHistorialClinicoBorrar();
export default controladorHistorialClinicoBorrar;
