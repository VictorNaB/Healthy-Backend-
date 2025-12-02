import { Request, Response } from "express";
import RelRolFuncionalidad from "../model/RelRolFuncionalidad";
import ServicioRolFuncionalidadActualizar from "../service/ServicioActualizarRolFuncionalidad";

class ControladorRolFuncionalidadActualizar extends ServicioRolFuncionalidadActualizar {
  public actualizarRelacion(req: Request, res: Response): void {
    const objTemporal = new RelRolFuncionalidad(0, 0);

    objTemporal.CodRol = req.body.CodRol;
    objTemporal.CodFuncionalidad = req.body.CodFuncionalidad;

    ServicioRolFuncionalidadActualizar.actualizarRelacion(objTemporal, res);
  }
}

const controladorRolFuncionalidadActualizar = new ControladorRolFuncionalidadActualizar();
export default controladorRolFuncionalidadActualizar;
