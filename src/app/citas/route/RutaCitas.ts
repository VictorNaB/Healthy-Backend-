import { Router } from "express";
import controladorCitaConsulta from "../controller/ControladorCitaConsulta";
import controladorCitaCrear from "../controller/ControladorCitaCrear";
import controladorCitaActualizar from "../controller/ControladorCitaActualizar";
import controladorCitaEliminar from "../controller/ControladorCitaEliminar";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosCitaCrear,
  datosCitaActualizar,
  datosCitaBorrar,
} from "../../../config/domain/ValidarCitas";

class RutaCita {
  public rutaCitaApi: Router;

  constructor() {
    this.rutaCitaApi = Router();
    this.rutaCitaApi.get("/getAll", controladorCitaConsulta.obtenerCitas);

    this.rutaCitaApi.post(
      "/add",
      datosCitaCrear,
      validarDatos.ahora,
      controladorCitaCrear.crearCita
    );

    this.rutaCitaApi.put(
      "/update",
      datosCitaActualizar,
      validarDatos.ahora,
      controladorCitaActualizar.actualizarCita
    );

    this.rutaCitaApi.delete(
      "/delete/:CodCita",
      datosCitaBorrar,
      validarDatos.ahora,
      controladorCitaEliminar.borrarCita
    );
  }

  
}

const rutaCita = new RutaCita();
export default rutaCita.rutaCitaApi;
