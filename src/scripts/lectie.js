import { supabase } from './supabase.js';
import { lectiiClasa9 } from './lectii-clasa9.js';
import { lectiiClasa10 } from './lectii-clasa10.js';
import { lectiiClasa11 } from './lectii-clasa11.js';

/** @type {Record<string, { titlu: string; teorie: string[]; cod?: string }>} */
const toateLectiile = {
  ...lectiiClasa9,
  ...lectiiClasa10,
  ...lectiiClasa11
};

/**
 * @param {string | number} idCapitol
 */
export async function incarcaLectieCapitol(idCapitol) {
  let denumire = '';
  let clasa = 9;

  try {
    const { data, error } = await supabase
      .from('capitole')
      .select('*')
      .eq('id_capitol', Number(idCapitol))
      .single();

    if (!error && data) {
      denumire = data.denumire || '';
      clasa = Number(data.clasa) || 9;
    }
  } catch {
  }

  if (denumire && toateLectiile[denumire]) {
    return {
      id: Number(idCapitol),
      clasa,
      ...toateLectiile[denumire]
    };
  }

  const lista = Object.values(toateLectiile);
  const indexFallback = (Number(idCapitol) % 100) - 1;
  const fallback = lista[indexFallback] || lista[0];

  return {
    id: Number(idCapitol),
    clasa,
    titlu: denumire || fallback.titlu,
    teorie: fallback.teorie,
    cod: fallback.cod
  };
}