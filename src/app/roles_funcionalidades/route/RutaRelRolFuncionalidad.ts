import { Router } from "express";
import controladorRolFuncionalidadCrear from "../controller/ControladorRolFuncionalidadCrear";
import controladorRolFuncionalidadActualizar from "../controller/ControladorRolFuncionalidadActualizar";
import controladorRolFuncionalidadBorrar from "../controller/ControladorRolFuncionalidadBorrar";
import controladorRolFuncionalidadConsulta from "../controller/ControladorRolFuncionalidadConsulta";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosRolFuncionalidadCrear,
  datosRolFuncionalidadActualizar,
  datosRolFuncionalidadBorrar,
} from "../../../config/domain/ValidarRelRolFuncionalidad";

class RutaRolFuncionalidad {
  public rutaRolFuncionalidadApi: Router;

  constructor() {
    this.rutaRolFuncionalidadApi = Router();

    // Consultar todas las relaciones rol-funcionalidad
    this.rutaRolFuncionalidadApi.get(
      "/getAll",
      controladorRolFuncionalidadConsulta.obtenerTodos
    );

    // Crear una nueva relación rol-funcionalidad
    this.rutaRolFuncionalidadApi.post(
      "/add",
      datosRolFuncionalidadCrear,
      validarDatos.ahora,
      controladorRolFuncionalidadCrear.crearRelacion
    );

    // Actualizar relación rol-funcionalidad
    this.rutaRolFuncionalidadApi.put(
      "/update",
      datosRolFuncionalidadActualizar,
      validarDatos.ahora,
      controladorRolFuncionalidadActualizar.actualizarRelacion
    );

    // Eliminar relación rol-funcionalidad
    this.rutaRolFuncionalidadApi.delete(
      "/delete/:CodRol/:CodFuncionalidad",
      datosRolFuncionalidadBorrar,
      validarDatos.ahora,
      controladorRolFuncionalidadBorrar.borrarRelacion
    );
  }
}

const rutaRolFuncionalidad = new RutaRolFuncionalidad();
export default rutaRolFuncionalidad.rutaRolFuncionalidadApi;
