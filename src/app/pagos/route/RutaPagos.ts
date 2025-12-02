import { Router } from "express";
import controladorPagosCrear from "../controller/ControladorPagoCrear";
import controladorPagosActualizar from "../controller/ControladorPagoActualizar";
import controladorPagosBorrar from "../controller/ControladorPagoBorrar";
import controladorPagosConsulta from "../controller/ControladorPagosConsulta";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosPagosCrear,
  datosPagosActualizar,
  datosPagosBorrar,
} from "../../../config/domain/ValidarPagos";

class RutaPagos {
  public rutaPagosApi: Router;

  constructor() {
    this.rutaPagosApi = Router();

    // Consultar todos los pagos
    this.rutaPagosApi.get(
      "/getAll",
      controladorPagosConsulta.obtenerPagos
    );

    // Crear un nuevo pago
    this.rutaPagosApi.post(
      "/add",
      datosPagosCrear,
      validarDatos.ahora,
      controladorPagosCrear.grabarPago
    );

    // Actualizar pago
    this.rutaPagosApi.put(
      "/update",
      datosPagosActualizar,
      validarDatos.ahora,
      controladorPagosActualizar.actualizarPago
    );

    // Eliminar pago
    this.rutaPagosApi.delete(
      "/delete/:CodPago",
      datosPagosBorrar,
      validarDatos.ahora,
      controladorPagosBorrar.borrarPago
    );
  }
}

const rutaPagos = new RutaPagos();
export default rutaPagos.rutaPagosApi;
