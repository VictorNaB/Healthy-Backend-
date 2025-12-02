import { Response } from "express";
import { sql_funcionalidad } from "../repository/Sql_Funcionalidad";
import pool from "../../../config/connection/dbConnections";


class ServicioConsultarFuncionalidades{
    protected static async ConsultaFuncionalidades(res:Response):Promise<any>{
        await pool.result(sql_funcionalidad.FIND_ALL).
        then((misdatos)=>{
            res.status(200).json(misdatos.rows)
        }).catch((mierror)=>{

            console.log(mierror);
            res.status(400).json({respuesta:"Error en la consulta"});
        });
    }
}

export default ServicioConsultarFuncionalidades;

