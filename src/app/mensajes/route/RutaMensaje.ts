import { Router } from "express";
import controladorMensajeCrear from "../controller/ControladorMensajeCrear";
import controladorMensajeActualizar from "../controller/ControladorMensajeActualizar";
import controladorMensajeBorrar from "../controller/ControladorMensajeBorrar";
import controladorMensajeConsultar from "../controller/ControladorMensajeConsultar";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosMensajeCrear,
  datosMensajeActualizar,
  datosMensajeBorrar,
} from "../../../config/domain/ValidarMensaje";

class RutaMensaje {
  public rutaMensajeApi: Router;

  constructor() {
    this.rutaMensajeApi = Router();

    // Consultar todos los mensajes
    this.rutaMensajeApi.get(
      "/getAll",
      controladorMensajeConsultar.consultarMensajes
    );

    // Crear un nuevo mensaje
    this.rutaMensajeApi.post(
      "/add",
      datosMensajeCrear,
      validarDatos.ahora,
      controladorMensajeCrear.crearMensaje
    );

    // Actualizar mensaje
    this.rutaMensajeApi.put(
      "/update",
      datosMensajeActualizar,
      validarDatos.ahora,
      controladorMensajeActualizar.actualizarMensaje
    );

    // Eliminar mensaje
    this.rutaMensajeApi.delete(
      "/delete/:CodMensaje",
      datosMensajeBorrar,
      validarDatos.ahora,
      controladorMensajeBorrar.borrarMensaje
    );
  }
}

const rutaMensaje = new RutaMensaje();
export default rutaMensaje.rutaMensajeApi;
