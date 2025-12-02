import { Router } from "express";
import controladorAccesoConsulta from "../controller/ControladorAccesoConsulta";
import controladorAccesoCrear from "../controller/ControladorAccesoCrear";
import controladorAccesoActualizar from "../controller/ControladorAccesoActualizar";
import controladorAccesoBorrar from "../controller/ControladorAccesoBorrar";
import validarDatos from "../../../middleware/Validardatos";


class RutaAcceso {
  public rutaAccesoApi: Router;

  constructor() {
    this.rutaAccesoApi = Router();
    this.rutaAccesoApi.get("/getAll", controladorAccesoConsulta.obtenerAccesos);
    this.rutaAccesoApi.post(
      "/add",
      validarDatos.ahora,
      controladorAccesoCrear.crearAcceso
    );
    this.rutaAccesoApi.put(
      "/update",
      validarDatos.ahora,
      controladorAccesoActualizar.actualizarAcceso
    );
    this.rutaAccesoApi.delete(
      "/delete/:CodUsuario",
      validarDatos.ahora,
      controladorAccesoBorrar.borrarAcceso
    );
  }
}

const rutaAcceso = new RutaAcceso();
export default rutaAcceso.rutaAccesoApi;
