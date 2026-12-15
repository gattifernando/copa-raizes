const entidades: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/** Escapa o HTML e transforma *trecho* em <em>trecho</em>. */
export function textoComEnfase(texto: string): string {
  const seguro = texto.replace(/[&<>"']/g, (c) => entidades[c] ?? c);
  return seguro.replace(/\*([^*]+)\*/g, '<em>$1</em>');
}
