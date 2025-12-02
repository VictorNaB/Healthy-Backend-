import { Router } from "express";
import controladorEncuestaCrear from "../controller/ControladorEncuestaCrear";
import controladorEncuestaActualizar from "../controller/ControladorEncuestaActualizar";
import controladorEncuestaBorrar from "../controller/ControladorEncuestaBorrar";
import controladorEncuestaConsultar from "../controller/ControladorEncuestaConsultar";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosEncuestaCrear,
  datosEncuestaActualizar,
  datosEncuestaBorrar,
} from "../../../config/domain/ValidarEncuesta";

class RutaEncuesta {
  public rutaEncuestaApi: Router;

  constructor() {
    this.rutaEncuestaApi = Router();

    // Consultar todas las encuestas
    this.rutaEncuestaApi.get(
      "/getAll",
      controladorEncuestaConsultar.consultarEncuestas
    );

    // Crear una nueva encuesta
    this.rutaEncuestaApi.post(
      "/add",
      datosEncuestaCrear,
      validarDatos.ahora,
      controladorEncuestaCrear.crearEncuesta
    );

    // Actualizar encuesta
    this.rutaEncuestaApi.put(
      "/update",
      datosEncuestaActualizar,
      validarDatos.ahora,
      controladorEncuestaActualizar.actualizarEncuesta
    );

    // Eliminar encuesta
    this.rutaEncuestaApi.delete(
      "/delete/:CodEncuesta",
      datosEncuestaBorrar,
      validarDatos.ahora,
      controladorEncuestaBorrar.borrarEncuesta
    );
  }
}

const rutaEncuesta = new RutaEncuesta();
export default rutaEncuesta.rutaEncuestaApi;
