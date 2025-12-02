import { Request,Response } from "express";
import ServicioActualizarFuncionalidad from "../service/ServicioActualizarFuncionalidad";
import Funcionalidad from "../model/Funcionalidad";

class ControladorActualizarFuncionalidad extends ServicioActualizarFuncionalidad{
    public CrearServicio(req:Request, res:Response):void{
        const objTemporal=new Funcionalidad(0,"","");
        objTemporal.codFuncionalidad =req.body.codFuncionalidad;
        objTemporal.nombreFuncionalidad = req.body.nombreFuncionalidad;
        objTemporal.urlFuncionalidad = req.body.urlFuncionalidad;
        ServicioActualizarFuncionalidad.GrabarFuncionalidad(objTemporal,res);
    }

}
const controladorActualizarFuncionalidad= new ControladorActualizarFuncionalidad();
export default controladorActualizarFuncionalidad;