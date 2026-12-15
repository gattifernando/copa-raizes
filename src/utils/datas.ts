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

const formatoLongo = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * "25 de dezembro de 2015"; com `fim` no mesmo mês, "25 e 26 de dezembro de 2008";
 * em meses diferentes, "30 de junho a 2 de julho de 2017".
 */
export function formatarDataLonga(inicio: Date, fim?: Date): string {
  if (!fim || fim.getTime() === inicio.getTime()) return formatoLongo.format(inicio);
  const mesmoMes =
    inicio.getUTCFullYear() === fim.getUTCFullYear() && inicio.getUTCMonth() === fim.getUTCMonth();
  if (mesmoMes) {
    const ligacao = fim.getUTCDate() - inicio.getUTCDate() === 1 ? ' e ' : ' a ';
    return `${inicio.getUTCDate()}${ligacao}${formatoLongo.format(fim)}`;
  }
  return `${formatoLongo.format(inicio).replace(/ de \d+$/, '')} a ${formatoLongo.format(fim)}`;
}
