import { Router } from "express";
import controladorDisponibilidadCrear from "../controller/ControladorDisponiblidadCrear";
import controladorDisponibilidadActualizar from "../controller/ControladorDisponiblidadActualizar";
import controladorDisponibilidadEliminar from "../controller/ControladorEliminarDisponibilidad";
import controladorDisponibilidadConsulta from "../controller/ControladorDisponibilidadConsultar";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosDisponibilidadCrear,
  datosDisponibilidadActualizar,
  datosDisponibilidadBorrar,
} from "../../../config/domain/ValidadDisponiblidad";

class RutaDisponibilidad {
  public rutaDisponibilidadApi: Router;

  constructor() {
    this.rutaDisponibilidadApi = Router();

    // Consultar todas las disponibilidades
    this.rutaDisponibilidadApi.get(
      "/getAll",
      controladorDisponibilidadConsulta.obtenerDisponibilidades
    );

    // Crear una nueva disponibilidad
    this.rutaDisponibilidadApi.post(
      "/add",
      datosDisponibilidadCrear,
      validarDatos.ahora,
      controladorDisponibilidadCrear.crearDisponibilidad
    );

    // Actualizar disponibilidad
    this.rutaDisponibilidadApi.put(
      "/update",
      datosDisponibilidadActualizar,
      validarDatos.ahora,
      controladorDisponibilidadActualizar.actualizarDisponibilidad
    );

    // Eliminar disponibilidad
    this.rutaDisponibilidadApi.delete(
      "/delete/:CodDisponibilidad",
      datosDisponibilidadBorrar,
      validarDatos.ahora,
      controladorDisponibilidadEliminar.borrarDisponibilidad
    );
  }
}

const rutaDisponibilidad = new RutaDisponibilidad();
export default rutaDisponibilidad.rutaDisponibilidadApi;
