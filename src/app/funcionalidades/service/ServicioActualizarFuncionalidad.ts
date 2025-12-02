import { Response } from "express";
import Funcionalidad from "../model/Funcionalidad";
import pool from "../../../config/connection/dbConnections";
import { sql_funcionalidad } from "../repository/Sql_Funcionalidad";

class ServicioActualizarFuncionalidad {
    protected static async GrabarFuncionalidad(obj: Funcionalidad, res:Response){
        await pool.task(async(consulta)=>{
            let caso=1;
            let objActualizado:any;
            const funcionalidad= await consulta.one(sql_funcionalidad.HOW_MANY,[obj.codFuncionalidad]);
            if (funcionalidad.cantidad>0){
                caso=2;
                objActualizado= await consulta.one(sql_funcionalidad.UPDATE,[obj.codFuncionalidad,obj.nombreFuncionalidad,obj.urlFuncionalidad]);
            }

            return {caso,objActualizado};
        }).then(({caso,objActualizado})=>{
            switch(caso){
                case 1:
                    res.status(400).json({respuesta:"Eso ya esta registrado"});
                    break;
                case 2:
                    res.status(200).json({respuesta:"Grabado",objActualizado});
            }
        }).catch((mierror)=>{
            console.log(mierror);
        });
    }      
}


export default ServicioActualizarFuncionalidad;