import { Response } from "express";
import Funcionalidad from "../model/Funcionalidad";
import pool from "../../../config/connection/dbConnections";
import { sql_funcionalidad } from "../repository/Sql_Funcionalidad";

class ServicioEliminarfuncionalidad {
    protected static async eliminar(obj:Funcionalidad, res:Response):Promise<any>{
        await pool.task(async(consulta)=>{

            let caso=0;
            let Objeliminado:any;
            const existe=await consulta.oneOrNone(sql_funcionalidad.FIND_BY,(obj.codFuncionalidad));

            if(!existe){
                caso=1;
            }
            
            if(existe){
                caso=2;
                Objeliminado=await consulta.result(sql_funcionalidad.DELETE,[obj.codFuncionalidad]);
            }

            return{caso,Objeliminado};
           
        }).then(({caso,Objeliminado})=>{
            switch (caso) {
                case 1:
                    res.status(400).json({respuesta:"la funcionalidad no existe"});
                    break;
                case 2:
                    res.status(200).json({respuesta:"Se elimino Correctamente","filas borradas":Objeliminado.rowCount,})
                    break;
            
                default:
                    break;
            }
        }).catch((mierror)=>{
            console.error("Error al eliminar la funcionalidad:", mierror);
            res.status(400).json({respuesta:"Tu porqueria no sirve"})
        });
    }
}

export default ServicioEliminarfuncionalidad;