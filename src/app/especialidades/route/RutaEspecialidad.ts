import { Router } from "express";
import controladorEspecialidadCrear from "../controller/ControladorEspecialidadCrear";
import controladorEspecialidadActualizar from "../controller/ControladorEspecialidadActualizar";
import controladorEspecialidadBorrar from "../controller/ControladorEspecialidadBorrar";
import controladorEspecialidadConsultar from "../controller/ControladorEspecialidadConsultar";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosEspecialidadCrear,
  datosEspecialidadActualizar,
  datosEspecialidadBorrar,
} from "../../../config/domain/ValidaEspecialidad";

class RutaEspecialidad {
  public rutaEspecialidadApi: Router;

  constructor() {
    this.rutaEspecialidadApi = Router();

    // Consultar todas las especialidades
    this.rutaEspecialidadApi.get(
      "/getAll",
      controladorEspecialidadConsultar.consultarEspecialidades
    );

    // Crear una nueva especialidad
    this.rutaEspecialidadApi.post(
      "/add",
      datosEspecialidadCrear,
      validarDatos.ahora,
      controladorEspecialidadCrear.crearEspecialidad
    );

    // Actualizar especialidad
    this.rutaEspecialidadApi.put(
      "/update",
      datosEspecialidadActualizar,
      validarDatos.ahora,
      controladorEspecialidadActualizar.actualizarEspecialidad
    );

    // Eliminar especialidad
    this.rutaEspecialidadApi.delete(
      "/delete/:CodEspecialidad",
      datosEspecialidadBorrar,
      validarDatos.ahora,
      controladorEspecialidadBorrar.borrarEspecialidad
    );
  }
}

const rutaEspecialidad = new RutaEspecialidad();
export default rutaEspecialidad.rutaEspecialidadApi;
