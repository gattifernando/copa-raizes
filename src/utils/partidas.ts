/** Partidas de um evento (campo `partidas` da coleção) e o que se calcula a partir delas. */

export interface TimeNaPartida {
  time: string;
  gols: number;
  jogadores?: string[] | undefined;
}

export interface Partida {
  times: [TimeNaPartida, TimeNaPartida];
  observacao?: string | undefined;
}

/** Vencedor da partida, ou `undefined` no empate. */
export function vencedor({ times: [a, b] }: Partida): TimeNaPartida | undefined {
  if (a.gols === b.gols) return undefined;
  return a.gols > b.gols ? a : b;
}

export interface LinhaDaClassificacao {
  time: string;
  jogos: number;
  vitorias: number;
  empates: number;
  derrotas: number;
  golsPro: number;
  golsContra: number;
}

/**
 * Classificação pelas partidas: mais vitórias, depois mais empates, depois saldo de gols
 * ("o time mais regular, com mais vitórias, levanta o troféu", na Copa Canelada).
 */
export function classificacao(partidas: Partida[]): LinhaDaClassificacao[] {
  const linhas = new Map<string, LinhaDaClassificacao>();
  const linha = (time: string) => {
    let l = linhas.get(time);
    if (!l) {
      l = { time, jogos: 0, vitorias: 0, empates: 0, derrotas: 0, golsPro: 0, golsContra: 0 };
      linhas.set(time, l);
    }
    return l;
  };

  for (const { times } of partidas) {
    const [a, b] = times;
    for (const [time, adversario] of [
      [a, b],
      [b, a],
    ] as const) {
      const l = linha(time.time);
      l.jogos++;
      l.golsPro += time.gols;
      l.golsContra += adversario.gols;
      if (time.gols > adversario.gols) l.vitorias++;
      else if (time.gols < adversario.gols) l.derrotas++;
      else l.empates++;
    }
  }

  const saldo = (l: LinhaDaClassificacao) => l.golsPro - l.golsContra;
  return [...linhas.values()].sort(
    (x, y) => y.vitorias - x.vitorias || y.empates - x.empates || saldo(y) - saldo(x),
  );
}
