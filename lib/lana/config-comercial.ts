/**
 * Configuración comercial editable. NADA de esto está decidido todavía:
 * no inventar valores. null = pendiente de confirmar por la autora.
 */
export const configComercial = {
  precio: null as string | null,
  moneda: null as string | null,
  dominio: null as string | null,
  enlaceCompra: null as string | null, // checkout de Hotmart
  garantia: null as string | null,
} as const;
