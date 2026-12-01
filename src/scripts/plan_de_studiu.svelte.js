// @ts-nocheck
import { supabase } from './supabase.js';

/**
 * @type {{
 *   activitati: Array<{ id: number, text: string, data: string, finalizat: boolean }>,
 *   seIncarca: boolean
 * }}
 */
export const planState = $state({
  activitati: [],
  seIncarca: true
});

// Citeste activitatile din tabelul planuri_studiu
export async function incarcaActivitati() {
  planState.seIncarca = true;

  const { data, error } = await supabase
    .from('planuri_studiu')
    .select('*')
    .order('id_plan', { ascending: true });

  if (error) {
    console.error('Eroare la citire:', error.message);
  } else {
    // Transformam randurile din DB in formatul folosit de interfata noastra
    planState.activitati = (data || []).map((rand) => ({
      id: rand.id_plan,
      text: rand.titlu,
      data: rand.termen_limita || 'Fără termen',
      finalizat: rand.finalizat || false
    }));
  }

  planState.seIncarca = false;
}

// Insereaza o activitate noua in planuri_studiu
export async function adaugaActivitate(text, dataLimita) {
  if (!text.trim()) return;

  const { data, error } = await supabase
    .from('planuri_studiu')
    .insert([
      {
        titlu: text.trim(),
        termen_limita: dataLimita.trim() || 'Fără termen',
        finalizat: false
      }
    ])
    .select();

  if (error) {
    console.error('Eroare la adăugare:', error.message);
  } else if (data && data[0]) {
    planState.activitati.push({
      id: data[0].id_plan,
      text: data[0].titlu,
      data: data[0].termen_limita,
      finalizat: data[0].finalizat
    });
  }
}

// Actualizeaza bifa (finalizat) dupa id_plan
export async function schimbaStatus(id) {
  const item = planState.activitati.find((a) => a.id === id);
  if (!item) return;

  const nouStatus = !item.finalizat;

  const { error } = await supabase
    .from('planuri_studiu')
    .update({ finalizat: nouStatus })
    .eq('id_plan', id);

  if (error) {
    console.error('Eroare la actualizare:', error.message);
  } else {
    item.finalizat = nouStatus;
  }
}

// Sterge activitatea din planuri_studiu dupa id_plan
export async function stergeActivitate(id) {
  const { error } = await supabase
    .from('planuri_studiu')
    .delete()
    .eq('id_plan', id);

  if (error) {
    console.error('Eroare la ștergere:', error.message);
  } else {
    planState.activitati = planState.activitati.filter((a) => a.id !== id);
  }
}