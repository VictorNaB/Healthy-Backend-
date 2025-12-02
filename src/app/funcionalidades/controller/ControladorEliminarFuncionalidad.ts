import { Request, Response } from "express";
import ServicioEliminarfuncionalidad from "../service/ServicioEliminarfuncionalidad";
import Funcionalidad from "../model/Funcionalidad";

class ControladorEliminarFuncionalidad extends ServicioEliminarfuncionalidad{
    public llamarEliminar(req:Request, res:Response):void{
        const codigo=Number(req.params.CodFuncionalidad);
        const objt=new Funcionalidad(codigo,req.body.nombreFuncionalidad, req.body.urlFuncionalidad);
        ServicioEliminarfuncionalidad.eliminar(objt,res);
    }

}

const controladorEliminarFuncionalidad= new ControladorEliminarFuncionalidad();
export default controladorEliminarFuncionalidad;