import { Router } from "express";
import controladorUsuarioEspecialidadCrear from "../controller/ControladorUsuarioEspecialidadCrear";
import controladorUsuarioEspecialidadActualizar from "../controller/ControladorUsuarioEspecialidadActualizar";
import controladorUsuarioEspecialidadBorrar from "../controller/ControladorUsuarioEspecialidadBorrar";
import controladorUsuarioEspecialidadConsultar from "../controller/ControladorUsuarioEspecialidadConsultar";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosUsuarioEspecialidadCrear,
  datosUsuarioEspecialidadActualizar,
  datosUsuarioEspecialidadBorrar,
} from "../../../config/domain/ValidarUsuarioEspecialidad";

class RutaUsuarioEspecialidad {
  public rutaUsuarioEspecialidadApi: Router;

  constructor() {
    this.rutaUsuarioEspecialidadApi = Router();

    // Consultar todas las relaciones usuario-especialidad
    this.rutaUsuarioEspecialidadApi.get(
      "/getAll",
      controladorUsuarioEspecialidadConsultar.consultarRelaciones
    );

    // Crear una nueva relación usuario-especialidad
    this.rutaUsuarioEspecialidadApi.post(
      "/add",
      datosUsuarioEspecialidadCrear,
      validarDatos.ahora,
      controladorUsuarioEspecialidadCrear.crearRelacion
    );

    // Actualizar relación usuario-especialidad
    this.rutaUsuarioEspecialidadApi.put(
      "/update",
      datosUsuarioEspecialidadActualizar,
      validarDatos.ahora,
      controladorUsuarioEspecialidadActualizar.actualizarRelacion
    );

    // Eliminar relación usuario-especialidad
    this.rutaUsuarioEspecialidadApi.delete(
      "/delete/:CodUsuario/:CodEspecialidad",
      datosUsuarioEspecialidadBorrar,
      validarDatos.ahora,
      controladorUsuarioEspecialidadBorrar.borrarRelacion
    );
  }
}

const rutaUsuarioEspecialidad = new RutaUsuarioEspecialidad();
export default rutaUsuarioEspecialidad.rutaUsuarioEspecialidadApi;
