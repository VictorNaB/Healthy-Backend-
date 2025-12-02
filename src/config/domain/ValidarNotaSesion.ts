import { body, param } from "express-validator";

export const datosNotaSesionCrear = [
  body("CodCita", "El código de la cita es obligatorio").not().isEmpty(),
  body("CodCita", "El código de la cita debe ser numérico").isInt(),

  body("CodEspecialista", "El código del especialista es obligatorio").not().isEmpty(),
  body("CodEspecialista", "El código del especialista debe ser numérico").isInt(),

  body("Resumen", "El resumen es obligatorio").not().isEmpty(),
  body("Resumen", "El resumen debe tener entre 5 y 500 caracteres").isLength({ min: 5, max: 500 }),

  body("Recomendaciones", "Las recomendaciones deben tener máximo 500 caracteres")
    .optional()
    .isLength({ max: 500 }),

  body("FechaRegistro", "La fecha de registro es obligatoria").not().isEmpty(),
  body("FechaRegistro", "La fecha de registro debe tener formato válido (YYYY-MM-DD)").isISO8601(),
];

export const datosNotaSesionActualizar = [
  body("CodNota", "El código de la nota es obligatorio").not().isEmpty(),
  body("CodNota", "El código de la nota debe ser numérico").isInt(),

  body("CodCita", "El código de la cita debe ser numérico").optional().isInt(),
  body("CodEspecialista", "El código del especialista debe ser numérico").optional().isInt(),
  body("Resumen", "El resumen debe tener entre 5 y 500 caracteres").optional().isLength({ min: 5, max: 500 }),
  body("Recomendaciones", "Las recomendaciones deben tener máximo 500 caracteres").optional().isLength({ max: 500 }),
  body("FechaRegistro", "La fecha de registro debe tener formato válido (YYYY-MM-DD)").optional().isISO8601(),
];

export const datosNotaSesionBorrar = [
  param("CodNota", "El código debe ser numérico").isInt(),
  param("CodNota", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
