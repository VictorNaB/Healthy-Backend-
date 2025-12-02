import { body, param } from "express-validator";

export const datosDetalleTratamientoCrear = [
  body("CodTratamiento", "El código del tratamiento es obligatorio").not().isEmpty(),
  body("CodTratamiento", "El código del tratamiento debe ser numérico").isInt(),

  body("TipoIntervencion", "El tipo de intervención es obligatorio").not().isEmpty(),
  body("TipoIntervencion", "Debe tener al menos 3 caracteres").isLength({ min: 3 }),

  body("Descripcion", "La descripción es obligatoria").not().isEmpty(),
  body("Descripcion", "Debe tener al menos 5 caracteres").isLength({ min: 5 }),

  body("Frecuencia", "La frecuencia es obligatoria").not().isEmpty(),

  body("Observaciones", "Las observaciones son obligatorias").not().isEmpty(),

  body("FechaRegistro", "Fecha inválida").optional().isISO8601(),
];

export const datosDetalleTratamientoActualizar = [
  body("CodDetalle", "El código del detalle es obligatorio").not().isEmpty(),
  body("CodDetalle", "El código del detalle debe ser numérico").isInt(),

  body("CodTratamiento", "El código del tratamiento debe ser numérico").optional().isInt(),
  body("TipoIntervencion", "El tipo de intervención debe tener mínimo 3 caracteres").optional().isLength({ min: 3 }),
  body("Descripcion", "La descripción debe tener al menos 5 caracteres").optional().isLength({ min: 5 }),
  body("Frecuencia", "La frecuencia debe ser un texto válido").optional().isString(),
  body("Observaciones", "Las observaciones deben ser un texto válido").optional().isString(),
  body("FechaRegistro", "Fecha inválida").optional().isISO8601(),
];

export const datosDetalleTratamientoBorrar = [
  param("CodDetalle", "El código del detalle debe ser numérico").isInt(),
  param("CodDetalle", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
