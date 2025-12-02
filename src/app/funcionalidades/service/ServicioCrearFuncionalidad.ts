import { Response } from "express";
import Funcionalidad from "../model/Funcionalidad";
import pool from "../../../config/connection/dbConnections";
import { sql_funcionalidad } from "../repository/Sql_Funcionalidad";

class ServicioCrearFuncionalidad {
    protected static async GrabarFuncionalidad(obj: Funcionalidad, res:Response){
        await pool.task(async(consulta)=>{
            let caso=1;
            let objGrabado:any;
            const funcionalidad= await consulta.one(sql_funcionalidad.HOW_MANY,[obj.nombreFuncionalidad]);
            if (funcionalidad.cantidad==0){
                caso=2;
                objGrabado= await consulta.result(sql_funcionalidad.ADD,[obj.nombreFuncionalidad, obj.urlFuncionalidad]);
            }

            return {caso,objGrabado};
        }).then(({caso,objGrabado})=>{
            switch(caso){
                case 1:
                    res.status(400).json({respuesta:"Eso ya esta registrado"});
                    break;
                case 2:
                    res.status(200).json({respuesta:"Grabado",objGrabado});
            }
        }).catch((mierror)=>{
            console.log(mierror);
        });
    }      
}


export default ServicioCrearFuncionalidad;