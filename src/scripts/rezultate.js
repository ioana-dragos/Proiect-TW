import { supabase } from './supabase.js';

/**
 * Calculează punctajul unui quiz și generează feedback-ul pentru fiecare întrebare.
 * @param {Array<{
 *   id: number | string,
 *   intrebare: string,
 *   corect: string,
 *   explicatie?: string
 * }>} intrebari
 * @param {Record<string | number, string>} raspunsuriUtilizator
 */
export function calculeazaPunctajSiFeedback(intrebari, raspunsuriUtilizator) {
  let corecte = 0;

  const detalii = intrebari.map((q, index) => {
    const ales = (raspunsuriUtilizator[q.id] ?? '').trim();
    const corectNorm = (q.corect ?? '').trim();
    const esteCorect = ales !== '' && ales.toLowerCase() === corectNorm.toLowerCase();
    if (esteCorect) corecte++;

    return {
      numar: index + 1,
      id: q.id,
      intrebare: q.intrebare,
      raspunsAles: ales || 'Fără răspuns',
      raspunsCorect: q.corect,
      esteCorect,
      explicatie:
        q.explicatie ||
        (esteCorect
          ? 'Răspuns corect! Ai stăpânit bine această noțiune.'
          : `Răspunsul corect este „${q.corect}”. Revizuiește această noțiune din lecție.`)
    };
  });

  const total = intrebari.length;
  const procent = total > 0 ? Math.round((corecte / total) * 100) : 0;

  let nivel = 'Necesită recapitulare';
  let mesajGeneral = 'Nu te descuraja! Recitește lecția din capitol și încearcă din nou quiz-ul.';

  if (procent >= 90) {
    nivel = 'Excelent';
    mesajGeneral = 'Felicitări! Stăpânești foarte bine acest capitol și poți trece la următorul.';
  } else if (procent >= 70) {
    nivel = 'Foarte bine';
    mesajGeneral = 'Rezultat bun! Mai ai doar câteva mici detalii de pus la punct.';
  } else if (procent >= 50) {
    nivel = 'Satisfăcător';
    mesajGeneral = 'Ai trecut pragul, dar îți recomandăm să mai rezolvi câteva exerciții din capitol.';
  }

  return {
    corecte,
    gresite: total - corecte,
    total,
    procent,
    nivel,
    mesajGeneral,
    detalii
  };
}

/**
 * Salvează scorul în tabelul rezultate din Supabase
 * @param {{
 *   id_utilizator?: number | null,
 *   id_quiz?: number | null,
 *   punctaj: number,
 *   total: number,
 *   procent: number
 * }} dateRezultat
 */
export async function salveazaRezultatInSupabase(dateRezultat) {
  try {
    const azi = new Date().toISOString().split('T')[0]; 
    const payload = {
      ...(dateRezultat.id_utilizator ? { id_utilizator: dateRezultat.id_utilizator } : {}),
      ...(dateRezultat.id_quiz ? { id_quiz: dateRezultat.id_quiz } : {}),
      punctaj: `${dateRezultat.punctaj}/${dateRezultat.total} (${dateRezultat.procent}%)`,
      data_rezolvarii: azi
    };

    const { error } = await supabase.from('rezultate').insert([payload]);
    if (error) {
      console.warn('Rezultatul nu a putut fi salvat în Supabase:', error.message);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}