import { Router } from "express";
import controladorTipoCitaCrear from "../controller/ControladorTipoCitaCrear";
import controladorTipoCitaActualizar from "../controller/ControladorTipoCitaActualizar";
import controladorTipoCitaBorrar from "../controller/ControladorTipoCitaBorrar";
import controladorTipoCitaConsulta from "../controller/ControladorTipoCitaConsulta";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosTipoCitaCrear,
  datosTipoCitaActualizar,
  datosTipoCitaBorrar,
} from "../../../config/domain/ValidarTipoCita";

class RutaTipoCita {
  public rutaTipoCitaApi: Router;

  constructor() {
    this.rutaTipoCitaApi = Router();

    // Consultar todos los tipos de cita
    this.rutaTipoCitaApi.get(
      "/getAll",
      controladorTipoCitaConsulta.obtenerTiposCita
    );

    // Crear un nuevo tipo de cita
    this.rutaTipoCitaApi.post(
      "/add",
      datosTipoCitaCrear,
      validarDatos.ahora,
      controladorTipoCitaCrear.crearTipoCita
    );

    // Actualizar tipo de cita
    this.rutaTipoCitaApi.put(
      "/update",
      datosTipoCitaActualizar,
      validarDatos.ahora,
      controladorTipoCitaActualizar.actualizarTipoCita
    );

    // Eliminar tipo de cita
    this.rutaTipoCitaApi.delete(
      "/delete/:CodTipoCita",
      datosTipoCitaBorrar,
      validarDatos.ahora,
      controladorTipoCitaBorrar.borrarTipoCita
    );
  }
}

const rutaTipoCita = new RutaTipoCita();
export default rutaTipoCita.rutaTipoCitaApi;
