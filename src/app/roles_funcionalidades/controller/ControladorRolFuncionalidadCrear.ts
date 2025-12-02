import { Request, Response } from "express";
import RelRolFuncionalidad from "../model/RelRolFuncionalidad";
import ServicioRolFuncionalidadCrear from "../service/ServicioCrearRolFuncionalidad";

class ControladorRolFuncionalidadCrear extends ServicioRolFuncionalidadCrear {
  public crearRelacion(req: Request, res: Response): void {
    const objTemporal = new RelRolFuncionalidad(0, 0);

    objTemporal.CodRol = req.body.CodRol;
    objTemporal.CodFuncionalidad = req.body.CodFuncionalidad;

    ServicioRolFuncionalidadCrear.grabarRelacion(objTemporal, res);
  }
}

const controladorRolFuncionalidadCrear = new ControladorRolFuncionalidadCrear();
export default controladorRolFuncionalidadCrear;
