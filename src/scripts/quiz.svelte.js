// @ts-nocheck
import { supabase } from './supabase.js';


/** @type {any} */
export const quizState = $state({
  listaQuizuri: [],
  seIncarca: true,
  filtruClasa: 'toate',

  // Starea pentru quiz-ul activ 
  quizActiv: null,
  intrebari: [],
  indexCurent: 0,
  raspunsUtilizator: '',
  verificat: false,
  esteCorect: false,
  scor: 0,
  finalizat: false
});

// Incarca toate quiz-urile + clasa din capitole + statusul din rezultate
export async function incarcaQuizuri() {
  quizState.seIncarca = true;

  const { data: quizuri, error } = await supabase
    .from('quiz')
    .select(`
      id_quiz,
      titlu,
      id_capitol,
      capitole (
        denumire,
        clasa
      )
    `)
    .order('id_quiz', { ascending: true });

  if (error) {
    console.error('Eroare la citire quiz-uri:', error.message);
    quizState.seIncarca = false;
    return;
  }

  // Luam rezultatele salvate ca sa marcam care sunt rezolvate
  const { data: rezultate } = await supabase
    .from('rezultate')
    .select('id_quiz, punctaj')
    .order('id_rezultat', { ascending: false });

  const mapaRezultate = new Map();
  (rezultate || []).forEach((r) => {
    if (!mapaRezultate.has(r.id_quiz)) {
      mapaRezultate.set(r.id_quiz, r.punctaj);
    }
  });

  quizState.listaQuizuri = (quizuri || []).map((q) => ({
    id: q.id_quiz,
    titlu: q.capitole?.denumire || q.titlu,
    clasa: q.capitole?.clasa || 9,
    rezolvat: mapaRezultate.has(q.id_quiz),
    punctaj: mapaRezultate.get(q.id_quiz) || null
  }));

  quizState.seIncarca = false;
}

// Deschide un quiz si ii incarca intrebarile din intrebari_quiz => exercitii
export async function incepeQuiz(quiz) {
  quizState.seIncarca = true;

  const { data, error } = await supabase
    .from('intrebari_quiz')
    .select('id_intrebare, enunt, varianta_a, varianta_b, varianta_c, varianta_d, raspuns_corect, explicatie')
    .eq('id_quiz', quiz.id)
    .order('id_intrebare', { ascending: true });

  if (error) {
    console.error('Eroare la incarcarea intrebarilor:', error.message);
    quizState.seIncarca = false;
    return;
  }

  quizState.intrebari = data || [];
  quizState.quizActiv = quiz;
  quizState.indexCurent = 0;
  quizState.raspunsUtilizator = '';
  quizState.verificat = false;
  quizState.esteCorect = false;
  quizState.scor = 0;
  quizState.finalizat = false;
  quizState.seIncarca = false;
}
// Verifica raspunsul curent
export function verificaRaspuns() {
  const intrebare = quizState.intrebari[quizState.indexCurent];
  if (!intrebare || !quizState.raspunsUtilizator.trim()) return;

  const dat = quizState.raspunsUtilizator.trim().toLowerCase();
  const corect = (intrebare.raspuns_corect || '').trim().toLowerCase();

  quizState.esteCorect = dat === corect;
  if (quizState.esteCorect) {
    quizState.scor += 1;
  }
  quizState.verificat = true;
}

// Trece la urmatoarea intrebare sau salveaza rezultatul final
export async function urmatoareaIntrebare() {
  if (quizState.indexCurent + 1 < quizState.intrebari.length) {
    quizState.indexCurent += 1;
    quizState.raspunsUtilizator = '';
    quizState.verificat = false;
    quizState.esteCorect = false;
  } else {
    quizState.finalizat = true;
    const textPunctaj = `${quizState.scor}/${quizState.intrebari.length}`;

    await supabase.from('rezultate').insert([
      {
        id_quiz: quizState.quizActiv.id,
        punctaj: textPunctaj
      }
    ]);
  }
}

// Revine la lista cu toate cartonasele
export async function inapoiLaLista() {
  quizState.quizActiv = null;
  quizState.intrebari = [];
  quizState.finalizat = false;
  await incarcaQuizuri();
}