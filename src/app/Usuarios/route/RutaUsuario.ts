import { Router } from "express";
import controladorUsuarioCrear from "../controller/ControladorUsuarioCrear";
import controladorUsuarioActualizar from "../controller/ControladorUsuarioActualizar";
import controladorUsuarioEliminar from "../controller/ControladorUsuarioEliminar";
import controladorUsuarioConsulta from "../controller/ControladorUsuarioConsulta";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosUsuarioCrear,
  datosUsuarioActualizar,
  datosUsuarioBorrar,
} from "../../../config/domain/ValidarUsuario";

class RutaUsuario {
  public rutaUsuarioApi: Router;

  constructor() {
    this.rutaUsuarioApi = Router();

    // Consultar todos los usuarios
    this.rutaUsuarioApi.get(
      "/getAll",
      controladorUsuarioConsulta.obtenerTodos
    );

    // Consultar usuario por ID
    this.rutaUsuarioApi.get(
      "/getById/:codUsuario",
      controladorUsuarioConsulta.obtenerPorId
    );

    // Crear un nuevo usuario
    this.rutaUsuarioApi.post(
      "/add",
      datosUsuarioCrear,
      validarDatos.ahora,
      controladorUsuarioCrear.crearUsuario
    );

    // Actualizar usuario
    this.rutaUsuarioApi.put(
      "/update",
      datosUsuarioActualizar,
      validarDatos.ahora,
      controladorUsuarioActualizar.actualizarUsuario
    );

    // Eliminar usuario
    this.rutaUsuarioApi.delete(
      "/delete/:codUsuario",
      datosUsuarioBorrar,
      validarDatos.ahora,
      controladorUsuarioEliminar.eliminarUsuario
    );
  }
}

const rutaUsuario = new RutaUsuario();
export default rutaUsuario.rutaUsuarioApi;
