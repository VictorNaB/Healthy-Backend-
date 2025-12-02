import { Router } from "express";
import controladorCrearFuncionalidad from "../controller/ControladorCrearFuncionalidad";
import controladorActualizarFuncionalidad from "../controller/ControladorActualizarFuncionalidad";
import controladorEliminarFuncionalidad from "../controller/ControladorEliminarFuncionalidad";
import controladorConsultarFuncionalidades from "../controller/ControladorConsultarFuncionalidad";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosFuncionalidadCrear,
  datosFuncionalidadActualizar,
  datosFuncionalidadBorrar,
} from "../../../config/domain/ValidadFuncionalidad";

class RutaFuncionalidad {
  public rutaFuncionalidadApi: Router;

  constructor() {
    this.rutaFuncionalidadApi = Router();

    // Consultar todas las funcionalidades
    this.rutaFuncionalidadApi.get(
      "/getAll",
      controladorConsultarFuncionalidades.llamarConsulta
    );

    // Crear una nueva funcionalidad
    this.rutaFuncionalidadApi.post(
      "/add",
      datosFuncionalidadCrear,
      validarDatos.ahora,
      controladorCrearFuncionalidad.CrearServicio
    );

    // Actualizar funcionalidad
    this.rutaFuncionalidadApi.put(
      "/update",
      datosFuncionalidadActualizar,
      validarDatos.ahora,
      controladorActualizarFuncionalidad.CrearServicio
    );

    // Eliminar funcionalidad
    this.rutaFuncionalidadApi.delete(
      "/delete/:CodFuncionalidad",
      datosFuncionalidadBorrar,
      validarDatos.ahora,
      controladorEliminarFuncionalidad.llamarEliminar
    );
  }
}

const rutaFuncionalidad = new RutaFuncionalidad();
export default rutaFuncionalidad.rutaFuncionalidadApi;
