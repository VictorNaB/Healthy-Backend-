import { Router } from "express";
import controladorTipoTelefonoCrear from "../controller/ControladorTipoTelefonoCrear";
import controladorTipoTelefonoActualizar from "../controller/ControladorTipoTelefonoActualizar";
import controladorTipoTelefonoBorrar from "../controller/ControladorTipoTelefonoBorrar";
import controladorTipoTelefonoConsulta from "../controller/ControladorTipoTelefonoConsulta";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosTipoTelefonoCrear,
  datosTipoTelefonoActualizar,
  datosTipoTelefonoBorrar,
} from "../../../config/domain/ValidarTipoTelefono";

class RutaTipoTelefono {
  public rutaTipoTelefonoApi: Router;

  constructor() {
    this.rutaTipoTelefonoApi = Router();

    // Consultar todos los tipos de teléfono
    this.rutaTipoTelefonoApi.get(
      "/getAll",
      controladorTipoTelefonoConsulta.obtenerTiposTelefono
    );

    // Crear un nuevo tipo de teléfono
    this.rutaTipoTelefonoApi.post(
      "/add",
      datosTipoTelefonoCrear,
      validarDatos.ahora,
      controladorTipoTelefonoCrear.crearTipoTelefono
    );

    // Actualizar tipo de teléfono
    this.rutaTipoTelefonoApi.put(
      "/update",
      datosTipoTelefonoActualizar,
      validarDatos.ahora,
      controladorTipoTelefonoActualizar.actualizarTipoTelefono
    );

    // Eliminar tipo de teléfono
    this.rutaTipoTelefonoApi.delete(
      "/delete/:CodTipoTelefono",
      datosTipoTelefonoBorrar,
      validarDatos.ahora,
      controladorTipoTelefonoBorrar.borrarTipoTelefono
    );
  }
}

const rutaTipoTelefono = new RutaTipoTelefono();
export default rutaTipoTelefono.rutaTipoTelefonoApi;
