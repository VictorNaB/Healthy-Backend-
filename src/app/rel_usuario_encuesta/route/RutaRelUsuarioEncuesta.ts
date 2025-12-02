import { Router } from "express";
import controladorRelUsuarioEncuestaCrear from "../controller/ControladorRelUsuarioEncuestaCrear";
import controladorRelUsuarioEncuestaActualizar from "../controller/ControladorRelUsuarioEncuestaActualizar";
import controladorRelUsuarioEncuestaBorrar from "../controller/ControladorRelUsuarioEncuestaBorrar";
import controladorRelUsuarioEncuestaConsulta from "../controller/ControladorRelUsuarioEncuestaConsulta";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosRelUsuarioEncuestaCrear,
  datosRelUsuarioEncuestaActualizar,
  datosRelUsuarioEncuestaBorrar,
} from "../../../config/domain/ValidarRelUsuarioEncuesta";

class RutaRelUsuarioEncuesta {
  public rutaRelUsuarioEncuestaApi: Router;

  constructor() {
    this.rutaRelUsuarioEncuestaApi = Router();

    // Consultar todas las relaciones usuario-encuesta
    this.rutaRelUsuarioEncuestaApi.get(
      "/getAll",
      controladorRelUsuarioEncuestaConsulta.obtenerRelaciones
    );

    // Crear una nueva relación usuario-encuesta
    this.rutaRelUsuarioEncuestaApi.post(
      "/add",
      datosRelUsuarioEncuestaCrear,
      validarDatos.ahora,
      controladorRelUsuarioEncuestaCrear.grabarRelacion
    );

    // Actualizar relación usuario-encuesta
    this.rutaRelUsuarioEncuestaApi.put(
      "/update",
      datosRelUsuarioEncuestaActualizar,
      validarDatos.ahora,
      controladorRelUsuarioEncuestaActualizar.actualizarRelacion
    );

    // Eliminar relación usuario-encuesta
    this.rutaRelUsuarioEncuestaApi.delete(
      "/delete/:CodUsuario/:CodEncuesta",
      datosRelUsuarioEncuestaBorrar,
      validarDatos.ahora,
      controladorRelUsuarioEncuestaBorrar.borrarRelacion
    );
  }
}

const rutaRelUsuarioEncuesta = new RutaRelUsuarioEncuesta();
export default rutaRelUsuarioEncuesta.rutaRelUsuarioEncuestaApi;
