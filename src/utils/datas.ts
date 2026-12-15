/**
 * As datas dos eventos são dias de calendário (AAAA-MM-DD), que o Zod transforma em
 * meia-noite UTC. Formatar no fuso de São Paulo mostraria o dia anterior (25/12 vira 24/12),
 * então a formatação usa UTC, que devolve exatamente o dia escrito no arquivo.
 */
const formatoCurto = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
});

/** 25/12/2008 */
export function formatarData(data: Date): string {
  return formatoCurto.format(data);
}

/** 2008-12-25, para o atributo datetime de <time>. */
export function dataIso(data: Date): string {
  return data.toISOString().slice(0, 10);
}
