import { z } from 'zod'

export const querySchema = z.object({
  searchTerm: z
    .string()
    .trim()
    .refine(
      (value) => value.length === 0 || value.length >= 2,
      'Ingresá al menos dos caracteres para buscar.',
    ),
  selectedCurrency: z.enum(['usd', 'eur', 'ars'], {
    error: 'Seleccioná una moneda válida.',
  }),
})

export type QueryFormData = z.infer<typeof querySchema>