import { body, param } from "express-validator";

export const datosTratamientoCrear = [
  body("CodPaciente", "El código del paciente es obligatorio").not().isEmpty(),
  body("CodPaciente", "El código del paciente debe ser numérico").isInt(),

  body("CodEspecialista", "El código del especialista es obligatorio").not().isEmpty(),
  body("CodEspecialista", "El código del especialista debe ser numérico").isInt(),

  body("CodHistorial", "El código del historial es obligatorio").not().isEmpty(),
  body("CodHistorial", "El código del historial debe ser numérico").isInt(),

  body("DiagnosticoAsociado", "El diagnóstico asociado es obligatorio").not().isEmpty(),
  body("DiagnosticoAsociado", "El diagnóstico asociado debe tener entre 5 y 255 caracteres").isLength({ min: 5, max: 255 }),

  body("Objetivos", "Los objetivos deben tener máximo 255 caracteres").optional().isLength({ max: 255 }),

  body("Estado", "El estado es obligatorio").not().isEmpty(),
  body("Estado", "El estado debe ser un texto de máximo 50 caracteres").isLength({ max: 50 }),

  body("FechaInicio", "La fecha de inicio es obligatoria").not().isEmpty(),
  body("FechaInicio", "Formato de fecha inválido (YYYY-MM-DD)").isISO8601(),

  body("FechaFin", "Formato de fecha inválido (YYYY-MM-DD)").optional().isISO8601(),
];

export const datosTratamientoActualizar = [
  body("CodTratamiento", "El código del tratamiento es obligatorio").not().isEmpty(),
  body("CodTratamiento", "El código del tratamiento debe ser numérico").isInt(),

  body("CodPaciente", "El código del paciente debe ser numérico").optional().isInt(),
  body("CodEspecialista", "El código del especialista debe ser numérico").optional().isInt(),
  body("CodHistorial", "El código del historial debe ser numérico").optional().isInt(),
  body("DiagnosticoAsociado", "El diagnóstico asociado debe tener entre 5 y 255 caracteres").optional().isLength({ min: 5, max: 255 }),
  body("Objetivos", "Los objetivos deben tener máximo 255 caracteres").optional().isLength({ max: 255 }),
  body("Estado", "El estado debe ser un texto de máximo 50 caracteres").optional().isLength({ max: 50 }),
  body("FechaInicio", "Formato de fecha inválido (YYYY-MM-DD)").optional().isISO8601(),
  body("FechaFin", "Formato de fecha inválido (YYYY-MM-DD)").optional().isISO8601(),
];

export const datosTratamientoBorrar = [
  param("CodTratamiento", "El código debe ser numérico").isInt(),
  param("CodTratamiento", "El código no puede tener más de 6 dígitos").isLength({ max: 6 }),
];
