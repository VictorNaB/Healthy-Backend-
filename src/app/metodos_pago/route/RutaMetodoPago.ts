import { Router } from "express";
import controladorMetodoPagoCrear from "../controller/ControladorMetodoDePagoCrear";
import controladorMetodoPagoActualizar from "../controller/ControladorMetodoDePagoActualizar";
import controladorMetodoPagoBorrar from "../controller/ControladorMetodoDePagoBorrar";
import controladorMetodoPagoConsultar from "../controller/ControladorMetodoDePagoConsultar";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosMetodoPagoCrear,
  datosMetodoPagoActualizar,
  datosMetodoPagoBorrar,
} from "../../../config/domain/ValidarMetodoPago";

class RutaMetodoPago {
  public rutaMetodoPagoApi: Router;

  constructor() {
    this.rutaMetodoPagoApi = Router();

    // Consultar todos los métodos de pago
    this.rutaMetodoPagoApi.get(
      "/getAll",
      controladorMetodoPagoConsultar.consultarMetodosPago
    );

    // Crear un nuevo método de pago
    this.rutaMetodoPagoApi.post(
      "/add",
      datosMetodoPagoCrear,
      validarDatos.ahora,
      controladorMetodoPagoCrear.crearMetodoPago
    );

    // Actualizar método de pago
    this.rutaMetodoPagoApi.put(
      "/update",
      datosMetodoPagoActualizar,
      validarDatos.ahora,
      controladorMetodoPagoActualizar.actualizarMetodoPago
    );

    // Eliminar método de pago
    this.rutaMetodoPagoApi.delete(
      "/delete/:CodMetodoPago",
      datosMetodoPagoBorrar,
      validarDatos.ahora,
      controladorMetodoPagoBorrar.borrarMetodoPago
    );
  }
}

const rutaMetodoPago = new RutaMetodoPago();
export default rutaMetodoPago.rutaMetodoPagoApi;
