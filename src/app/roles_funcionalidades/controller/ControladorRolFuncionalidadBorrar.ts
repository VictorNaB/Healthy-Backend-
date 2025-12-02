import { Request, Response } from "express";
import RelRolFuncionalidad from "../model/RelRolFuncionalidad";
import ServicioRolFuncionalidadBorrar from "../service/ServicioBorrarRelRolFuncionalidad";

class ControladorRolFuncionalidadBorrar extends ServicioRolFuncionalidadBorrar {
  public borrarRelacion(req: Request, res: Response): void {
    const objTemporal = new RelRolFuncionalidad(0, 0);

    objTemporal.CodRol = req.body.CodRol;
    objTemporal.CodFuncionalidad = req.body.CodFuncionalidad;

    ServicioRolFuncionalidadBorrar.borrarRelacion(objTemporal, res);
  }
}

const controladorRolFuncionalidadBorrar = new ControladorRolFuncionalidadBorrar();
export default controladorRolFuncionalidadBorrar;
