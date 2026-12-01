// @ts-nocheck
import { supabase } from './supabase.js';

/** @type {any} */
export const exercitiiState = $state({
  listaCapitole: [],
  seIncarca: true,
  filtruClasa: 'toate',

  // Starea pentru capitolul activ 
  capitolActiv: null,
  exercitii: [],
  indexCurent: 0,
  codUtilizator: {},      
  rezolvate: {},          
  arataExplicatie: false,
  arataRezolvare: false
});

export async function incarcaCapitoleExercitii() {
  exercitiiState.seIncarca = true;

  const { data: capitole, error } = await supabase
    .from('capitole')
    .select('id_capitol, denumire, clasa')
    .gte('id_capitol', 6)
    .lte('id_capitol', 17)
    .order('id_capitol', { ascending: true });

  if (error) {
    console.error('Eroare la citire capitole:', error.message);
    exercitiiState.seIncarca = false;
    return;
  }

  const { data: toateExercitiile } = await supabase
    .from('exercitii')
    .select('id_exercitiu, id_capitol');

  const numarPerCapitol = new Map();
  (toateExercitiile || []).forEach((ex) => {
    numarPerCapitol.set(ex.id_capitol, (numarPerCapitol.get(ex.id_capitol) || 0) + 1);
  });

  exercitiiState.listaCapitole = (capitole || []).map((c) => ({
    id: c.id_capitol,
    titlu: c.denumire,
    clasa: c.clasa,
    totalExercitii: numarPerCapitol.get(c.id_capitol) || 0
  }));

  exercitiiState.seIncarca = false;
}

export async function deschideCapitol(capitol) {
  exercitiiState.seIncarca = true;

  const { data, error } = await supabase
    .from('exercitii')
    .select('id_exercitiu, enunt, raspuns_corect, explicatie')
    .eq('id_capitol', capitol.id)
    .order('id_exercitiu', { ascending: true });

  if (error) {
    console.error('Eroare la incarcarea exercitiilor:', error.message);
    exercitiiState.seIncarca = false;
    return;
  }

  exercitiiState.exercitii = data || [];
  exercitiiState.capitolActiv = capitol;
  exercitiiState.indexCurent = 0;
  exercitiiState.arataExplicatie = false;
  exercitiiState.arataRezolvare = false;
  exercitiiState.seIncarca = false;
}

export function selecteazaExercitiu(index) {
  exercitiiState.indexCurent = index;
  exercitiiState.arataExplicatie = false;
  exercitiiState.arataRezolvare = false;
}

export function comutaRezolvat(idExercitiu) {
  exercitiiState.rezolvate[idExercitiu] = !exercitiiState.rezolvate[idExercitiu];
}

export function inapoiLaCapitole() {
  exercitiiState.capitolActiv = null;
  exercitiiState.exercitii = [];
}