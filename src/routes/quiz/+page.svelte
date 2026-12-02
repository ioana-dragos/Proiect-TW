<script>
  import { onMount } from 'svelte';
  import '../../css/quiz.css';
  import {
    quizState,
    incarcaQuizuri,
    incepeQuiz,
    selecteazaVarianta,
    obtineVariante,
    obtineTextRaspunsCorect,
    esteVariantaCorecta,
    verificaRaspuns,
    urmatoareaIntrebare,
    inapoiLaLista
  } from '../../scripts/quiz.svelte';

  onMount(() => {
    incarcaQuizuri();
  });

  let quizuriFiltrate = $derived(
    quizState.filtruClasa === 'toate'
      ? quizState.listaQuizuri
      : quizState.listaQuizuri.filter((/** @type {any} */q) => q.clasa === quizState.filtruClasa)
  );

  /** @param {number} nr */
  function formatClasa(nr) {
    if (nr === 9) return 'CLASA A IX-A';
    if (nr === 10) return 'CLASA A X-A';
    if (nr === 11) return 'CLASA A XI-A';
    return `CLASA A ${nr}-A`;
  }
</script>

<div class="quiz-page">
  {#if !quizState.quizActiv}
    <!-- ECRAN 1: CATALOGUL CU 3 CARTONASE PE RAND -->
    <header class="quiz-header">
      <span class="subtitle">VERIFICĂ-ȚI CUNOȘTINȚELE</span>
      <h1>Quiz-uri pe capitole</h1>

      <div class="filter-bar">
        <button
          class="filter-btn"
          class:active={quizState.filtruClasa === 'toate'}
          onclick={() => (quizState.filtruClasa = 'toate')}
        >
          Toate
        </button>
        <button
          class="filter-btn"
          class:active={quizState.filtruClasa === 9}
          onclick={() => (quizState.filtruClasa = 9)}
        >
          Clasa a IX-a
        </button>
        <button
          class="filter-btn"
          class:active={quizState.filtruClasa === 10}
          onclick={() => (quizState.filtruClasa = 10)}
        >
          Clasa a X-a
        </button>
        <button
          class="filter-btn"
          class:active={quizState.filtruClasa === 11}
          onclick={() => (quizState.filtruClasa = 11)}
        >
          Clasa a XI-a
        </button>
      </div>
    </header>

    <div class="quiz-grid">
      {#each quizuriFiltrate as quiz (quiz.id)}
        <div class="quiz-card">
          <div class="card-top">
            <span class="class-badge">{formatClasa(quiz.clasa)}</span>
            {#if quiz.rezolvat}
              <span class="status-badge done">Rezolvat · {quiz.punctaj}</span>
            {:else}
              <span class="status-badge pending">Nerezolvat</span>
            {/if}
          </div>

          <h2 class="card-title">{quiz.titlu}</h2>

          <button class="btn-start" onclick={() => incepeQuiz(quiz)}>
            {quiz.rezolvat ? 'Reia quiz-ul' : 'Începe'}
          </button>
        </div>
      {/each}
    </div>

  {:else}
    <!-- ECRAN 2: REZOLVAREA QUIZ-ULUI SELECTAT -->
    <div class="active-quiz-wrapper">
      <button class="btn-back" onclick={inapoiLaLista}>
        ← Înapoi la toate quiz-urile
      </button>

      <div class="active-header">
        <span class="subtitle">
          {formatClasa(quizState.quizActiv.clasa)} · {quizState.quizActiv.titlu.toUpperCase()}
        </span>
        <h1>Testează ce ai învățat</h1>
      </div>

      {#if quizState.intrebari.length === 0}
        <div class="question-box">
          <p>Acest quiz nu are încă întrebări adăugate în baza de date.</p>
        </div>

      {:else if quizState.finalizat}
        <div class="question-box result-box">
          <span class="q-counter">QUIZ FINALIZAT</span>
          <h2>Ai obținut {quizState.scor} din {quizState.intrebari.length} puncte!</h2>
          <button class="btn-primary" onclick={inapoiLaLista}>
            Înapoi la lista de quiz-uri
          </button>
        </div>

      {:else}
        {@const intrebare = quizState.intrebari[quizState.indexCurent]}
        {@const variante = obtineVariante(intrebare)}
        {@const raspunsCorectText = obtineTextRaspunsCorect(intrebare)}
        <div class="question-box">
          <span class="q-counter">
            Întrebarea {quizState.indexCurent + 1} din {quizState.intrebari.length}
          </span>

          <h2 class="q-text">{intrebare.enunt}</h2>

          {#if variante.length > 0}
            <div class="mc-options-list" role="radiogroup" aria-label="Variante de răspuns">
              {#each variante as opt}
                {@const isSelected = quizState.raspunsUtilizator === opt.text}
                {@const isCorrectOption = esteVariantaCorecta(intrebare, opt)}
                <button
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  class="mc-option-btn"
                  class:selected={isSelected && !quizState.verificat}
                  class:correct={quizState.verificat && isCorrectOption}
                  class:wrong={quizState.verificat && isSelected && !isCorrectOption}
                  disabled={quizState.verificat}
                  onclick={() => selecteazaVarianta(opt.text)}
                >
                  <span class="mc-option-key">{opt.key}</span>
                  <span class="mc-option-text">{opt.text}</span>
                </button>
              {/each}
            </div>
          {:else}
            <input
              type="text"
              class="answer-input"
              placeholder="Scrie răspunsul tău aici..."
              bind:value={quizState.raspunsUtilizator}
              disabled={quizState.verificat}
            />
          {/if}

          {#if quizState.verificat}
            <div class="feedback-box" class:correct={quizState.esteCorect} class:wrong={!quizState.esteCorect}>
              <strong>
                {quizState.esteCorect
                  ? 'Corect!'
                  : `Greșit. Răspunsul corect este: ${raspunsCorectText}`}
              </strong>
              {#if intrebare.explicatie}
                <p>{intrebare.explicatie}</p>
              {/if}
            </div>

            <button class="btn-primary" onclick={urmatoareaIntrebare}>
              {quizState.indexCurent + 1 < quizState.intrebari.length
                ? 'Următoarea întrebare'
                : 'Finalizează quiz-ul'}
            </button>
          {:else}
            <button
              class="btn-primary"
              disabled={!quizState.raspunsUtilizator.trim()}
              onclick={verificaRaspuns}
            >
              Trimite răspunsul
            </button>
          {/if}
        </div>
      {/if}
    </div>
  {/if}
</div>