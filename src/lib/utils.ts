/** Junta classes CSS ignorando valores vazios (versão leve do `cn` do shadcn, sem dependências). */
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
