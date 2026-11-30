<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { incarcaLectieCapitol } from '../../../scripts/lectie.js';
  import '../../../css/lectie.css';

  interface Lectie {
    id: number;
    clasa: number;
    titlu: string;
    teorie: string[];
    cod?: string;
  }

  let lectie = $state<Lectie | null>(null);
  let seIncarca = $state<boolean>(true);

  onMount(async () => {
    const idParam = page.params.id ?? '1';
    lectie = await incarcaLectieCapitol(idParam);
    seIncarca = false;
  });
</script>

<main class="lectie-page">
  <a href="/capitole{lectie ? `?clasa=${lectie.clasa}` : ''}" class="back-btn">
    ← Înapoi la capitole
  </a>

  {#if seIncarca}
    <p class="loading-msg">Se încarcă lecția...</p>
  {:else if lectie}
    <article class="lectie-box">
      <p class="lectie-clasa">
        CLASA A {lectie.clasa === 9 ? 'IX' : lectie.clasa === 10 ? 'X' : 'XI'}-A
      </p>
      <h1 class="lectie-titlu">{lectie.titlu}</h1>

      <div class="lectie-teorie">
        {#each lectie.teorie as paragraf}
          <p>{paragraf}</p>
        {/each}

        {#if lectie.cod}
          <pre class="lectie-cod"><code>{lectie.cod}</code></pre>
        {/if}
      </div>

      <div class="lectie-butoane">
        <a href="/capitole/{lectie.id}/exercitii" class="btn-exercitii">Exerciții</a>
        <a href="/quiz?capitol={lectie.id}&clasa={lectie.clasa}" class="btn-quiz">Quiz</a>
      </div>
    </article>
  {/if}
</main>