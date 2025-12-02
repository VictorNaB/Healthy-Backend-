import { Router } from "express";
import controladorNotaSesionCrear from "../controller/ControladorNotaSesionCrear";
import controladorNotaSesionActualizar from "../controller/ControladorNotaSesionActualizar";
import controladorNotaSesionBorrar from "../controller/ControladorNotaSesionBorrar";
import controladorNotaSesionConsultar from "../controller/ControladorNotaSesionConsultar";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosNotaSesionCrear,
  datosNotaSesionActualizar,
  datosNotaSesionBorrar,
} from "../../../config/domain/ValidarNotaSesion";

class RutaNotaSesion {
  public rutaNotaSesionApi: Router;

  constructor() {
    this.rutaNotaSesionApi = Router();

    // Consultar todas las notas de sesión
    this.rutaNotaSesionApi.get(
      "/getAll",
      controladorNotaSesionConsultar.consultarNotasSesion
    );

    // Crear una nueva nota de sesión
    this.rutaNotaSesionApi.post(
      "/add",
      datosNotaSesionCrear,
      validarDatos.ahora,
      controladorNotaSesionCrear.crearNotaSesion
    );

    // Actualizar nota de sesión
    this.rutaNotaSesionApi.put(
      "/update",
      datosNotaSesionActualizar,
      validarDatos.ahora,
      controladorNotaSesionActualizar.actualizarNotaSesion
    );

    // Eliminar nota de sesión
    this.rutaNotaSesionApi.delete(
      "/delete/:CodNota",
      datosNotaSesionBorrar,
      validarDatos.ahora,
      controladorNotaSesionBorrar.borrarNotaSesion
    );
  }
}

const rutaNotaSesion = new RutaNotaSesion();
export default rutaNotaSesion.rutaNotaSesionApi;
