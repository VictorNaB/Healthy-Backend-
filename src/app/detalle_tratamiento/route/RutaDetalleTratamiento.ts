import { Router } from "express";
import controladorDetalleTratamientoCrear from "../controller/ControladorDetalleTratamientoCrear";
import controladorDetalleTratamientoActualizar from "../controller/ControladorDetalleTratamientoActualizar";
import controladorDetalleTratamientoEliminar from "../controller/ControladorDetalleTratamientoBorrar";
import controladorDetalleTratamientoConsulta from "../controller/ControladorDetallerTratamientoConsultar";
import validarDatos from "../../../middleware/Validardatos";
import { 
  datosDetalleTratamientoCrear, 
  datosDetalleTratamientoActualizar, 
  datosDetalleTratamientoBorrar 
} from "../../../config/domain/ValidarDetalleTratamiento";

class RutaDetalleTratamiento {
  public rutaDetalleTratamientoApi: Router;

  constructor() {
    this.rutaDetalleTratamientoApi = Router();

    this.rutaDetalleTratamientoApi.get(
      "/getAll",
      controladorDetalleTratamientoConsulta.obtenerDetalles
    );

    this.rutaDetalleTratamientoApi.post(
      "/add",
      datosDetalleTratamientoCrear,
      validarDatos.ahora,
      controladorDetalleTratamientoCrear.crearDetalle
    );

    this.rutaDetalleTratamientoApi.put(
      "/update",
      datosDetalleTratamientoActualizar,
      validarDatos.ahora,
      controladorDetalleTratamientoActualizar.actualizarDetalle
    );

    this.rutaDetalleTratamientoApi.delete(
      "/delete/:CodDetalle",
      datosDetalleTratamientoBorrar,
      validarDatos.ahora,
      controladorDetalleTratamientoEliminar.borrarDetalle
    );
  }
}

const rutaDetalleTratamiento = new RutaDetalleTratamiento();
export default rutaDetalleTratamiento.rutaDetalleTratamientoApi;
