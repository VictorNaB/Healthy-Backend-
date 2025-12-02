import { Router } from "express";
import controladorHistorialClinicoCrear from "../controller/ControladorHistorialClinicoCrear";
import controladorHistorialClinicoActualizar from "../controller/ControladorHistorialClinicoActualizar";
import controladorHistorialClinicoBorrar from "../controller/ControladorHistorialClinicoBorrar";
import controladorHistorialClinicoConsultar from "../controller/ControladorHistorialClinicoConsultar";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosHistorialClinicoCrear,
  datosHistorialClinicoActualizar,
  datosHistorialClinicoBorrar,
} from "../../../config/domain/ValidarHistorialClinico";

class RutaHistorialClinico {
  public rutaHistorialClinicoApi: Router;

  constructor() {
    this.rutaHistorialClinicoApi = Router();

    // Consultar todos los historiales clínicos
    this.rutaHistorialClinicoApi.get(
      "/getAll",
      controladorHistorialClinicoConsultar.consultarHistoriales
    );

    // Crear un nuevo historial clínico
    this.rutaHistorialClinicoApi.post(
      "/add",
      datosHistorialClinicoCrear,
      validarDatos.ahora,
      controladorHistorialClinicoCrear.crearHistorial
    );

    // Actualizar historial clínico
    this.rutaHistorialClinicoApi.put(
      "/update",
      datosHistorialClinicoActualizar,
      validarDatos.ahora,
      controladorHistorialClinicoActualizar.actualizarHistorial
    );

    // Eliminar historial clínico
    this.rutaHistorialClinicoApi.delete(
      "/delete/:CodHistorial",
      datosHistorialClinicoBorrar,
      validarDatos.ahora,
      controladorHistorialClinicoBorrar.borrarHistorial
    );
  }
}

const rutaHistorialClinico = new RutaHistorialClinico();
export default rutaHistorialClinico.rutaHistorialClinicoApi;
