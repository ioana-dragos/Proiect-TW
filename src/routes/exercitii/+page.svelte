<script>
  import { onMount } from 'svelte';
  import '../../css/exercitii.css';
  import {
    exercitiiState,
    incarcaCapitoleExercitii,
    deschideCapitol,
    selecteazaExercitiu,
    comutaRezolvat,
    inapoiLaCapitole
  } from '../../scripts/exercitii.svelte.js';

  onMount(() => {
    incarcaCapitoleExercitii();
  });

  let capitoleFiltrate = $derived(
    exercitiiState.filtruClasa === 'toate'
      ? exercitiiState.listaCapitole
      : exercitiiState.listaCapitole.filter(
          (/** @type {any} */ c) => c.clasa === exercitiiState.filtruClasa
        )
  );

  /** @param {number} nr */
  function formatClasa(nr) {
    if (nr === 9) return 'CLASA A IX-A';
    if (nr === 10) return 'CLASA A X-A';
    if (nr === 11) return 'CLASA A XI-A';
    return `CLASA A ${nr}-A`;
  }
</script>

<div class="exercitii-page">
  {#if !exercitiiState.capitolActiv}
    <!-- ECRAN 1: CATALOGUL CAPITOLELOR DE EXERCITII -->
    <header class="ex-header">
      <span class="subtitle">CULEGERE INTERACTIVĂ</span>
      <h1>Exerciții și probleme de cod</h1>

      <div class="filter-bar">
        <button
          class="filter-btn"
          class:active={exercitiiState.filtruClasa === 'toate'}
          onclick={() => (exercitiiState.filtruClasa = 'toate')}
        >
          Toate
        </button>
        <button
          class="filter-btn"
          class:active={exercitiiState.filtruClasa === 9}
          onclick={() => (exercitiiState.filtruClasa = 9)}
        >
          Clasa a IX-a
        </button>
        <button
          class="filter-btn"
          class:active={exercitiiState.filtruClasa === 10}
          onclick={() => (exercitiiState.filtruClasa = 10)}
        >
          Clasa a X-a
        </button>
        <button
          class="filter-btn"
          class:active={exercitiiState.filtruClasa === 11}
          onclick={() => (exercitiiState.filtruClasa = 11)}
        >
          Clasa a XI-a
        </button>
      </div>
    </header>

    <div class="ex-grid">
      {#each capitoleFiltrate as cap (cap.id)}
        <div class="ex-card">
          <div class="card-top">
            <span class="class-badge">{formatClasa(cap.clasa)}</span>
            <span class="count-badge">
              {cap.totalExercitii} {cap.totalExercitii === 1 ? 'problemă' : 'probleme'}
            </span>
          </div>

          <h2 class="card-title">{cap.titlu}</h2>

          <button class="btn-open" onclick={() => deschideCapitol(cap)}>
            Rezolvă exercițiile
          </button>
        </div>
      {/each}
    </div>

  {:else}
    <!-- ECRAN 2: WORKSPACE SPLIT-VIEW (2 COLOANE) -->
    <div class="workspace-wrapper">
      <div class="workspace-topbar">
        <div class="topbar-left">
          <button class="btn-back" onclick={inapoiLaCapitole}>
            ← Înapoi la capitole
          </button>
          <div class="topbar-title-group">
            <span class="subtitle">{formatClasa(exercitiiState.capitolActiv.clasa)}</span>
            <h1>{exercitiiState.capitolActiv.titlu}</h1>
          </div>
        </div>

        <!-- PASTILE NUMEROTATE (#1, #2, #3...) -->
        {#if exercitiiState.exercitii.length > 0}
          <div class="problem-pills">
            {#each exercitiiState.exercitii as item, idx (item.id_exercitiu)}
              <button
                class="pill-btn"
                class:current={idx === exercitiiState.indexCurent}
                class:solved={exercitiiState.rezolvate[item.id_exercitiu]}
                onclick={() => selecteazaExercitiu(idx)}
              >
                #{idx + 1}
                {#if exercitiiState.rezolvate[item.id_exercitiu]}✓{/if}
              </button>
            {/each}
          </div>
        {/if}
      </div>

      {#if exercitiiState.exercitii.length === 0}
        <div class="empty-box">
          <p>Acest capitol nu are încă exerciții adăugate în baza de date.</p>
        </div>
      {:else}
        {@const ex = exercitiiState.exercitii[exercitiiState.indexCurent]}
        {@const esteRezolvat = !!exercitiiState.rezolvate[ex.id_exercitiu]}

        <div class="split-container">
          <!-- COLOANA STANGA: ENUNT + EXPLICATIE -->
          <section class="panel statement-panel">
            <div class="panel-header">
              <span class="problem-label">
                Exercițiul {exercitiiState.indexCurent + 1} din {exercitiiState.exercitii.length}
              </span>
              {#if esteRezolvat}
                <span class="solved-tag">Rezolvat ✓</span>
              {/if}
            </div>

            <div class="statement-text">
              {ex.enunt}
            </div>

            {#if ex.explicatie}
              <div class="hint-area">
                <button
                  type="button"
                  class="btn-hint"
                  onclick={() => (exercitiiState.arataExplicatie = !exercitiiState.arataExplicatie)}
                >
                  {exercitiiState.arataExplicatie ? 'Ascunde indicația' : 'Vezi indicație / explicație'}
                </button>

                {#if exercitiiState.arataExplicatie}
                  <div class="hint-box">
                    <strong>Indicație de rezolvare:</strong>
                    <p>{ex.explicatie}</p>
                  </div>
                {/if}
              </div>
            {/if}
          </section>

          <!-- COLOANA DREAPTA: EDITOR DE COD + COMPARARE REZOLVARE -->
          <section class="panel editor-panel">
            <div class="editor-header">
              <span>Soluția ta (C++ / Pseudocod)</span>
              <span class="editor-lang">main.cpp</span>
            </div>

            <textarea
              class="code-editor"
              placeholder="// Scrie aici rezolvarea ta..."
              spellcheck="false"
              bind:value={exercitiiState.codUtilizator[ex.id_exercitiu]}
            ></textarea>

            <div class="editor-actions">
              <button
                type="button"
                class="btn-compare"
                onclick={() => (exercitiiState.arataRezolvare = !exercitiiState.arataRezolvare)}
              >
                {exercitiiState.arataRezolvare
                  ? 'Ascunde rezolvarea oficială'
                  : 'Compară cu rezolvarea oficială'}
              </button>

              <button
                type="button"
                class="btn-mark"
                class:marked={esteRezolvat}
                onclick={() => comutaRezolvat(ex.id_exercitiu)}
              >
                {esteRezolvat ? 'Rezolvat ✓' : 'Marchează ca rezolvat'}
              </button>
            </div>

            {#if exercitiiState.arataRezolvare}
              <div class="official-solution">
                <span class="solution-label">REZOLVARE OFICIALĂ</span>
                <pre><code>{ex.raspuns_corect || 'Nu a fost adăugată încă o rezolvare.'}</code></pre>
              </div>
            {/if}
          </section>
        </div>
      {/if}
    </div>
  {/if}
</div>