// @ts-nocheck
import { supabase } from './supabase.js';
import { adminData, initAdminData } from './admin.svelte.js';
import { quizClasa11 } from './quiz-clasa11.js';

/** @type {any} */
export const quizState = $state({
  listaQuizuri: [],
  seIncarca: true,
  filtruClasa: 'toate',

  quizActiv: null,
  intrebari: [],
  indexCurent: 0,
  raspunsUtilizator: '',
  verificat: false,
  esteCorect: false,
  scor: 0,
  finalizat: false
});

export async function incarcaQuizuri() {
  quizState.seIncarca = true;
  initAdminData();

  const mapaRezultate = new Map();
  let quizuriDb = [];

  try {
    const [{ data: rezultate }, { data: qDb }] = await Promise.all([
      supabase
        .from('rezultate')
        .select('id_quiz, punctaj')
        .order('id_rezultat', { ascending: false }),
      supabase
        .from('quiz')
        .select('id_quiz, titlu, id_capitol')
        .order('id_quiz', { ascending: true })
    ]);

    (rezultate || []).forEach((r) => {
      if (!mapaRezultate.has(r.id_quiz)) {
        mapaRezultate.set(r.id_quiz, r.punctaj);
      }
    });

    quizuriDb = qDb || [];
  } catch {
  }

  const titluriCuQuiz11 = new Set(quizClasa11.map((q) => q.capitol));

  quizState.listaQuizuri = adminData.quizuri
    .filter((q) => !(q.clasa === 11 && titluriCuQuiz11.has(q.titlu)))
    .map((q) => ({
      id: q.id,
      titlu: q.titlu,
      clasa: q.clasa || 9,
      id_capitol: q.id_capitol,
      rezolvat: mapaRezultate.has(q.id),
      punctaj: mapaRezultate.get(q.id) || null
    }));

  const extraClasa11 = quizClasa11.map((q, idx) => {
    const dinDb = quizuriDb.find((row) => row.titlu === q.titlu);
    const idFinal = dinDb ? dinDb.id_quiz : 13 + idx;

    return {
      id: idFinal,
      titlu: q.titlu,
      clasa: 11,
      id_capitol: dinDb ? dinDb.id_capitol : 14 + idx,
      rezolvat: mapaRezultate.has(idFinal),
      punctaj: mapaRezultate.get(idFinal) || null
    };
  });

  quizState.listaQuizuri = [...quizState.listaQuizuri, ...extraClasa11];
  quizState.seIncarca = false;
}

export async function incepeQuiz(quiz) {
  quizState.seIncarca = true;
  initAdminData();

  const quizLocal = adminData.quizuri.find((q) => q.id === quiz.id);
  let intrebari = (quizLocal?.intrebari || []).map((i) => ({
    id_intrebare: i.id,
    enunt: i.enunt,
    varianta_a: i.varianta_a,
    varianta_b: i.varianta_b,
    varianta_c: i.varianta_c,
    varianta_d: i.varianta_d,
    raspuns_corect: i.raspuns_corect,
    explicatie: i.explicatie
  }));

  if (intrebari.length === 0) {
    try {
      const { data, error } = await supabase
        .from('intrebari_quiz')
        .select('id_intrebare, enunt, varianta_a, varianta_b, varianta_c, varianta_d, raspuns_corect, explicatie')
        .eq('id_quiz', quiz.id)
        .order('id_intrebare', { ascending: true });

      if (!error && data && data.length > 0) {
        intrebari = data;
      }
    } catch {
    }
  }

  if (intrebari.length === 0) {
    const local11 = quizClasa11.find((q) => q.titlu === quiz.titlu);
    if (local11) {
      intrebari = local11.intrebari.map((i, idx) => ({
        id_intrebare: idx + 1,
        ...i
      }));
    }
  }

  quizState.intrebari = intrebari;
  quizState.quizActiv = quiz;
  quizState.indexCurent = 0;
  quizState.raspunsUtilizator = '';
  quizState.verificat = false;
  quizState.esteCorect = false;
  quizState.scor = 0;
  quizState.finalizat = false;
  quizState.seIncarca = false;
}

export function obtineVariante(intrebare) {
  if (!intrebare) return [];
  return [
    { key: 'A', text: (intrebare.varianta_a || '').trim() },
    { key: 'B', text: (intrebare.varianta_b || '').trim() },
    { key: 'C', text: (intrebare.varianta_c || '').trim() },
    { key: 'D', text: (intrebare.varianta_d || '').trim() }
  ].filter((v) => v.text.length > 0);
}

export function obtineTextRaspunsCorect(intrebare) {
  if (!intrebare) return '';
  const raw = (intrebare.raspuns_corect || '').trim();
  const variante = obtineVariante(intrebare);
  const byKey = variante.find((v) => v.key.toLowerCase() === raw.toLowerCase());
  return byKey ? byKey.text : raw;
}

export function esteVariantaCorecta(intrebare, opt) {
  if (!intrebare || !opt) return false;
  const corect = (intrebare.raspuns_corect || '').trim().toLowerCase();
  return corect === opt.key.toLowerCase() || corect === opt.text.trim().toLowerCase();
}

export function selecteazaVarianta(text) {
  if (quizState.verificat) return;
  quizState.raspunsUtilizator = text;
}

export function verificaRaspuns() {
  const intrebare = quizState.intrebari[quizState.indexCurent];
  if (!intrebare || !quizState.raspunsUtilizator.trim()) return;

  const dat = quizState.raspunsUtilizator.trim().toLowerCase();
  const corectText = obtineTextRaspunsCorect(intrebare).trim().toLowerCase();
  const corectRaw = (intrebare.raspuns_corect || '').trim().toLowerCase();

  quizState.esteCorect = dat === corectText || dat === corectRaw;
  if (quizState.esteCorect) {
    quizState.scor += 1;
  }
  quizState.verificat = true;
}

export async function urmatoareaIntrebare() {
  if (quizState.indexCurent + 1 < quizState.intrebari.length) {
    quizState.indexCurent += 1;
    quizState.raspunsUtilizator = '';
    quizState.verificat = false;
    quizState.esteCorect = false;
  } else {
    quizState.finalizat = true;
    const textPunctaj = `${quizState.scor}/${quizState.intrebari.length}`;

    try {
      await supabase.from('rezultate').insert([
        {
          id_quiz: quizState.quizActiv.id,
          punctaj: textPunctaj
        }
      ]);
    } catch {
    }
  }
}

export async function inapoiLaLista() {
  quizState.quizActiv = null;
  quizState.intrebari = [];
  quizState.finalizat = false;
  await incarcaQuizuri();
}