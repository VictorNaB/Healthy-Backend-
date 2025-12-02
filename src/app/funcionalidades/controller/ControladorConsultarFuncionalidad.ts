import { Request, Response } from "express";
import ServicioConsultarFuncionalidades from "../service/ServicioConsultarFuncionalides.ts";


class ControladorConsultarFuncionalidades extends ServicioConsultarFuncionalidades{
    public llamarConsulta(req:Request,res:Response):void{
        ServicioConsultarFuncionalidades.ConsultaFuncionalidades(res);
    }


}

const controladorConsultarFuncionalidades= new ControladorConsultarFuncionalidades();
export default controladorConsultarFuncionalidades;