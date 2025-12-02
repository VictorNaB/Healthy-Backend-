import { Router } from "express";
import controladorTipoDocumentoCrear from "../controller/ControladorTipoDocumentoCrear";
import controladorTipoDocumentoActualizar from "../controller/ControladorTipoDocumentoActualizar";
import controladorTipoDocumentoBorrar from "../controller/ControladorTipoDocumentoBorrar";
import controladorTipoDocumentoConsulta from "../controller/ControladorTipoDocumentoConsulta";
import validarDatos from "../../../middleware/Validardatos";
import {
  datosTipoDocumentoCrear,
  datosTipoDocumentoActualizar,
  datosTipoDocumentoBorrar,
} from "../../../config/domain/ValidarTipoDocumento";

class RutaTipoDocumento {
  public rutaTipoDocumentoApi: Router;

  constructor() {
    this.rutaTipoDocumentoApi = Router();

    // Consultar todos los tipos de documento
    this.rutaTipoDocumentoApi.get(
      "/getAll",
      controladorTipoDocumentoConsulta.obtenerTiposDocumento
    );

    // Crear un nuevo tipo de documento
    this.rutaTipoDocumentoApi.post(
      "/add",
      datosTipoDocumentoCrear,
      validarDatos.ahora,
      controladorTipoDocumentoCrear.crearTipoDocumento
    );

    // Actualizar tipo de documento
    this.rutaTipoDocumentoApi.put(
      "/update",
      datosTipoDocumentoActualizar,
      validarDatos.ahora,
      controladorTipoDocumentoActualizar.actualizarTipoDocumento
    );

    // Eliminar tipo de documento
    this.rutaTipoDocumentoApi.delete(
      "/delete/:CodTipoDocumento",
      datosTipoDocumentoBorrar,
      validarDatos.ahora,
      controladorTipoDocumentoBorrar.borrarTipoDocumento
    );
  }
}

const rutaTipoDocumento = new RutaTipoDocumento();
export default rutaTipoDocumento.rutaTipoDocumentoApi;
