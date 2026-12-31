"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Ano atual pelo relógio de quem visita. As páginas são geradas na publicação, então o ano do servidor (`builtYear`)
 * ficaria parado na virada até a publicação seguinte; ele só vale até o JavaScript carregar.
 */
export function CurrentYear({ builtYear }: { builtYear: number }) {
  return useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => builtYear);
}
