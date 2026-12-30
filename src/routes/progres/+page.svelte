<script lang="ts">
  import { onMount } from 'svelte';
  import { supabase } from '../../scripts/supabase.js';
  import '../../css/progres.css';

  interface RezultatRow {
    id_rezultat: number;
    id_quiz: number | null;
    punctaj: string;
    data_rezolvarii: string | null;
    titluQuiz: string;
    clasa: number | null;
  }

  let rezultate = $state<RezultatRow[]>([]);
  let seIncarca = $state<boolean>(true);
  let eroare = $state<string>('');

  function formateazaClasa(clasa: number | null): string {
    if (clasa === 9) return 'Clasa a IX-a';
    if (clasa === 10) return 'Clasa a X-a';
    if (clasa === 11) return 'Clasa a XI-a';
    return '—';
  }

  function calculeazaProcentDinText(punctaj: string): number | null {
    if (!punctaj) return null;
    const matchPct = punctaj.match(/(\d+)\s*%/);
    if (matchPct) return Number(matchPct[1]);

    const matchFractie = punctaj.match(/(\d+)\s*\/\s*(\d+)/);
    if (matchFractie) {
      const obt = Number(matchFractie[1]);
      const tot = Number(matchFractie[2]);
      if (tot > 0) return Math.round((obt / tot) * 100);
    }
    return null;
  }

  let totalRezultate = $derived(rezultate.length);
  let quizuriUnice = $derived(
    new Set(rezultate.map((r) => r.id_quiz).filter((id) => id !== null)).size
  );
  let medieProcent = $derived.by(() => {
    const procente = rezultate
      .map((r) => calculeazaProcentDinText(r.punctaj))
      .filter((p): p is number => p !== null);
    if (procente.length === 0) return null;
    return Math.round(procente.reduce((a, b) => a + b, 0) / procente.length);
  });

  onMount(async () => {
    seIncarca = true;
    eroare = '';

    try {
      const { data: rezDb, error: errRez } = await supabase
        .from('rezultate')
        .select('id_rezultat, id_quiz, punctaj, data_rezolvarii')
        .order('id_rezultat', { ascending: false });

      if (errRez) throw errRez;

      const { data: quizDb } = await supabase
        .from('quiz')
        .select('id_quiz, titlu, id_capitol');

      const { data: capDb } = await supabase
        .from('capitole')
        .select('id_capitol, clasa');

      const mapaCapitole = new Map<number, number>();
      (capDb || []).forEach((c: { id_capitol: number; clasa: number }) => {
        mapaCapitole.set(c.id_capitol, Number(c.clasa));
      });

      const mapaQuiz = new Map<number, { titlu: string; clasa: number | null }>();
      (quizDb || []).forEach((q: { id_quiz: number; titlu: string; id_capitol: number }) => {
        mapaQuiz.set(q.id_quiz, {
          titlu: q.titlu || `Quiz #${q.id_quiz}`,
          clasa: mapaCapitole.get(q.id_capitol) ?? null
        });
      });

      rezultate = (rezDb || []).map((r: any) => {
        const infoQuiz = r.id_quiz ? mapaQuiz.get(r.id_quiz) : undefined;
        return {
          id_rezultat: r.id_rezultat,
          id_quiz: r.id_quiz ?? null,
          punctaj: r.punctaj || '—',
          data_rezolvarii: r.data_rezolvarii || null,
          titluQuiz: infoQuiz?.titlu || (r.id_quiz ? `Quiz #${r.id_quiz}` : 'Quiz InfoLearn'),
          clasa: infoQuiz?.clasa ?? null
        };
      });
    } catch (e) {
      console.error('Eroare la încărcarea progresului:', e);
      eroare = 'Nu s-au putut încărca datele din baza de date momentan.';
    } finally {
      seIncarca = false;
    }
  });
</script>

<main class="progres-page">
  <header class="progres-header">
    <span class="progres-badge">EVOLUȚIA TA</span>
    <h1 class="progres-titlu">Progresul tău</h1>
  </header>

  {#if seIncarca}
    <p class="progres-info">Se încarcă progresul...</p>
  {:else if eroare}
    <div class="progres-empty">
      <p>{eroare}</p>
    </div>
  {:else}
    <section class="stats-grid">
      <div class="stat-card">
        <span class="stat-label">Încercări finalizate</span>
        <span class="stat-value">{totalRezultate}</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Quiz-uri rezolvate</span>
        <span class="stat-value">{quizuriUnice}</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Media scorurilor</span>
        <span class="stat-value">{medieProcent !== null ? `${medieProcent}%` : '—'}</span>
      </div>
    </section>

    {#if rezultate.length === 0}
      <div class="progres-empty">
        <p>Nu ai rezolvat încă niciun quiz. Începe unul ca să îți vezi progresul aici!</p>
        <div class="empty-actions">
          <a href="/quiz" class="btn-primary">Mergi la Quiz</a>
          <a href="/capitole" class="btn-secondary">Vezi Capitole</a>
        </div>
      </div>
    {:else}
      <section class="istoric-section">
        <h2 class="istoric-titlu">Istoric rezultate</h2>
        <div class="tabel-wrapper">
          <table class="progres-tabel">
            <thead>
              <tr>
                <th>Quiz</th>
                <th>Clasă</th>
                <th>Punctaj</th>
                <th>Data</th>
              </tr>
            </thead>
            <tbody>
              {#each rezultate as row (row.id_rezultat)}
                <tr>
                  <td class="col-titlu">{row.titluQuiz}</td>
                  <td>{formateazaClasa(row.clasa)}</td>
                  <td>
                    <span class="scor-pill">{row.punctaj}</span>
                  </td>
                  <td class="col-data">{row.data_rezolvarii || '—'}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      </section>
    {/if}
  {/if}
</main>