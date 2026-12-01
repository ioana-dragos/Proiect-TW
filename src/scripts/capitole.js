import { supabase } from './supabase.js';

/** @type {Record<number, Array<{ id: number; numar: string; titlu: string }>>} */
export const capitoleDefault = {
  9: [
    { id: 101, numar: '01', titlu: 'Algoritmi și pseudocod' },
    { id: 102, numar: '02', titlu: 'Variabile și tipuri de date' },
    { id: 103, numar: '03', titlu: 'Structuri de control' },
    { id: 104, numar: '04', titlu: 'Probleme recapitulative' }
  ],
  10: [
    { id: 201, numar: '01', titlu: 'Tablouri unidimensionale (Vectori)' },
    { id: 202, numar: '02', titlu: 'Tablouri bidimensionale (Matrice)' },
    { id: 203, numar: '03', titlu: 'Șiruri de caractere' },
    { id: 204, numar: '04', titlu: 'Subprograme (Funcții)' }
  ],
  11: [
    { id: 301, numar: '01', titlu: 'Recursivitate' },
    { id: 302, numar: '02', titlu: 'Metoda Backtracking' },
    { id: 303, numar: '03', titlu: 'Grafuri neorientate' },
    { id: 304, numar: '04', titlu: 'Grafuri orientate și arbori' }
  ]
};

/** @type {Promise<any[] | null> | null} */
let sincronizareInCurs = null;

/**
 * @returns {Promise<any[] | null>}
 */
async function populeazaSupabaseDacaEGol() {
  if (sincronizareInCurs) return sincronizareInCurs;

  sincronizareInCurs = (async () => {
    const deInserat = [9, 10, 11].flatMap((clasa) =>
      capitoleDefault[clasa].map((cap) => ({
        denumire: cap.titlu,
        clasa
      }))
    );

    const { data, error } = await supabase
      .from('capitole')
      .insert(deInserat)
      .select('*');

    if (error) {
      console.error('Eroare la inserarea capitolelor în Supabase:', error.message);
      return null;
    }

    return data;
  })();

  const rezultat = await sincronizareInCurs;
  sincronizareInCurs = null;
  return rezultat;
}

/**
 * @param {number} clasa
 */
export async function incarcaCapitolePeClasa(clasa) {
  try {
    let { data, error } = await supabase
      .from('capitole')
      .select('*')
      .order('id_capitol', { ascending: true });

    if (!error && (!data || data.length === 0)) {
      const inserate = await populeazaSupabaseDacaEGol();
      if (inserate && inserate.length > 0) {
        data = [...inserate].sort((a, b) => Number(a.id_capitol) - Number(b.id_capitol));
      }
    }

    if (!error && data && data.length > 0) {
      const filtrate = data.filter((item) => {
        if (item.clasa === undefined || item.clasa === null) {
          return clasa === 9;
        }
        return Number(item.clasa) === Number(clasa);
      });

      if (filtrate.length > 0) {
        return filtrate.map((item, idx) => ({
          id: item.id_capitol,
          numar: String(idx + 1).padStart(2, '0'),
          titlu: item.denumire || `Capitolul ${idx + 1}`
        }));
      }
    }
  } catch (err) {
    console.error('Eroare conexiune Supabase:', err);
  }

  const cheie = clasa === 10 || clasa === 11 ? clasa : 9;
  return capitoleDefault[cheie];
}