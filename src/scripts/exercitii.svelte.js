// @ts-nocheck
import { supabase } from './supabase.js';
import { adminData, initAdminData } from './admin.svelte.js';
import { exercitiiClasa11 } from './exercitii-clasa11.js';

/** @type {any} */
export const exercitiiState = $state({
  listaCapitole: [],
  seIncarca: true,
  filtruClasa: 'toate',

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
  initAdminData();

  let capitoleLista = adminData.capitole.map((c) => ({
    id_capitol: c.id,
    denumire: c.titlu,
    clasa: c.clasa
  }));

  const numarPerCapitol = new Map();

  adminData.exercitii.forEach((ex) => {
    if (ex.enunt && ex.enunt.trim().length > 0) {
      numarPerCapitol.set(ex.id_capitol, (numarPerCapitol.get(ex.id_capitol) || 0) + 1);
    }
  });

  try {
    const [{ data: capitole, error: errCap }, { data: exDb, error: errEx }] = await Promise.all([
      supabase
        .from('capitole')
        .select('id_capitol, denumire, clasa')
        .gte('id_capitol', 6)
        .lte('id_capitol', 17)
        .order('id_capitol', { ascending: true }),
      supabase
        .from('exercitii')
        .select('id_capitol')
    ]);

    if (!errCap && capitole && capitole.length > 0) {
      capitoleLista = capitole;
    }

    if (!errEx && exDb && exDb.length > 0) {
      const numarDb = new Map();
      exDb.forEach((ex) => {
        numarDb.set(ex.id_capitol, (numarDb.get(ex.id_capitol) || 0) + 1);
      });
      numarDb.forEach((cnt, idCap) => {
        numarPerCapitol.set(idCap, cnt);
      });
    }
  } catch {
  }

  exercitiiClasa11.forEach((ex) => {
    if (!numarPerCapitol.has(ex.id_capitol)) {
      const totalLocal11 = exercitiiClasa11.filter((e) => e.id_capitol === ex.id_capitol).length;
      numarPerCapitol.set(ex.id_capitol, totalLocal11);
    }
  });

  exercitiiState.listaCapitole = capitoleLista.map((c) => ({
    id: c.id_capitol,
    titlu: c.denumire,
    clasa: c.clasa,
    totalExercitii: numarPerCapitol.get(c.id_capitol) || 0
  }));

  exercitiiState.seIncarca = false;
}

export async function deschideCapitol(capitol) {
  exercitiiState.seIncarca = true;
  initAdminData();

  let lista = [];

  try {
    const { data, error } = await supabase
      .from('exercitii')
      .select('id_exercitiu, titlu, dificultate, enunt, raspuns_corect, explicatie')
      .eq('id_capitol', capitol.id)
      .order('id_exercitiu', { ascending: true });

    if (!error && data && data.length > 0) {
      lista = data;
    }
  } catch {
  }

  if (lista.length === 0) {
    lista = adminData.exercitii
      .filter((ex) => ex.id_capitol === capitol.id && ex.enunt && ex.enunt.trim().length > 0)
      .map((ex) => ({
        id_exercitiu: ex.id,
        titlu: ex.titlu,
        dificultate: ex.dificultate,
        enunt: ex.enunt,
        raspuns_corect: ex.raspuns_corect,
        explicatie: ex.explicatie
      }));
  }

  if (lista.length === 0) {
    lista = exercitiiClasa11
      .filter((ex) => ex.id_capitol === capitol.id)
      .map((ex, idx) => ({
        id_exercitiu: 1100 + capitol.id * 10 + idx,
        titlu: ex.titlu,
        dificultate: ex.dificultate,
        enunt: ex.enunt,
        raspuns_corect: ex.raspuns_corect,
        explicatie: ex.explicatie
      }));
  }

  exercitiiState.exercitii = lista;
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