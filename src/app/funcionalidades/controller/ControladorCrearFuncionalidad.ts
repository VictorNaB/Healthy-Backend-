import { Request,Response } from "express";
import ServicioCrearFuncionalidad from "../service/ServicioCrearFuncionalidad";
import Funcionalidad from "../model/Funcionalidad";

class ControladorCrearFuncionalidad extends ServicioCrearFuncionalidad{
    public CrearServicio(req:Request, res:Response):void{
        const objTemporal=new Funcionalidad(0,"","");
        objTemporal.nombreFuncionalidad = req.body.nombreFuncionalidad;
        objTemporal.urlFuncionalidad = req.body.urlFuncionalidad;

        ServicioCrearFuncionalidad.GrabarFuncionalidad(objTemporal,res);
    }

}

const controladorCrearFuncionalidad= new ControladorCrearFuncionalidad();
export default controladorCrearFuncionalidad;