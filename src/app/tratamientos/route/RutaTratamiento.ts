import { Router } from "express";
import controladorTratamientoCrear from "../controller/ControladorTratamientoCrear";
import controladorTratamientoActualizar from "../controller/ControladorTratamientoActualizar";
import controladorTratamientoBorrar from "../controller/ControladorTratamientoBorrar";
import controladorTratamientoConsultar from "../controller/ControladorTratamientoConsultar";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosTratamientoCrear,
  datosTratamientoActualizar,
  datosTratamientoBorrar,
} from "../../../config/domain/ValidarTratamiento";

class RutaTratamiento {
  public rutaTratamientoApi: Router;

  constructor() {
    this.rutaTratamientoApi = Router();

    // Consultar todos los tratamientos
    this.rutaTratamientoApi.get(
      "/getAll",
      controladorTratamientoConsultar.consultarTratamientos
    );

    // Crear un nuevo tratamiento
    this.rutaTratamientoApi.post(
      "/add",
      datosTratamientoCrear,
      validarDatos.ahora,
      controladorTratamientoCrear.crearTratamiento
    );

    // Actualizar tratamiento
    this.rutaTratamientoApi.put(
      "/update",
      datosTratamientoActualizar,
      validarDatos.ahora,
      controladorTratamientoActualizar.actualizarTratamiento
    );

    // Eliminar tratamiento
    this.rutaTratamientoApi.delete(
      "/delete/:CodTratamiento",
      datosTratamientoBorrar,
      validarDatos.ahora,
      controladorTratamientoBorrar.borrarTratamiento
    );
  }
}

const rutaTratamiento = new RutaTratamiento();
export default rutaTratamiento.rutaTratamientoApi;
