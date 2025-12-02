import { body, param } from "express-validator";

export const datosHistorialClinicoCrear = [
  body("CodPaciente", "El código del paciente es obligatorio").not().isEmpty(),
  body("CodPaciente", "El código del paciente debe ser numérico").isInt(),

  body("IdTratamiento", "El id del tratamiento debe ser numérico").optional().isInt(),
  body("Diagnostico", "El diagnóstico es obligatorio").not().isEmpty(),
  body("Diagnostico", "El diagnóstico debe tener entre 5 y 255 caracteres").isLength({ min: 5, max: 255 }),

  body("FechaRegistro", "La fecha de registro es obligatoria").not().isEmpty(),
  body("FechaRegistro", "La fecha de registro debe tener formato válido (YYYY-MM-DD)").isISO8601(),
];

export const datosHistorialClinicoActualizar = [
  body("CodHistorial", "El código del historial clínico es obligatorio").not().isEmpty(),
  body("CodHistorial", "El código del historial clínico debe ser numérico").isInt(),

  body("CodPaciente", "El código del paciente debe ser numérico").optional().isInt(),
  body("IdTratamiento", "El id del tratamiento debe ser numérico").optional().isInt(),
  body("Diagnostico", "El diagnóstico debe tener entre 5 y 255 caracteres").optional().isLength({ min: 5, max: 255 }),
  body("FechaRegistro", "La fecha de registro debe tener formato válido (YYYY-MM-DD)").optional().isISO8601(),
];

export const datosHistorialClinicoBorrar = [
  param("CodHistorial", "El código debe ser numérico").isInt(),
  param("CodHistorial", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
