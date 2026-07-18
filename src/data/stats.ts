export type Stat =
  | { type: "number"; value: number; suffix: string; label: string; decimals?: number }
  | { type: "text"; value: string; label: string };

export const stats: Stat[] = [
  { type: "number", value: 500, suffix: "+", label: "Clientes atendidos" },
  { type: "number", value: 95, suffix: "%", label: "Casos solucionados" },
  { type: "number", value: 4, suffix: "", label: "Áreas de atuação" },
  { type: "text", value: "Atendimento", label: "Online e Presencial" },
];
