<script>
  import { onMount } from "svelte";
  import "../../css/plan_de_studiu.css";
  import {
    planState,
    incarcaActivitati,
    adaugaActivitate,
    schimbaStatus,
    stergeActivitate
  } from "../../scripts/plan_de_studiu.svelte.js";

  let textNou = $state("");
  let dataNoua = $state("");

  onMount(() => {
    incarcaActivitati();
  });

  let total = $derived(planState.activitati.length);
  let finalizate = $derived(planState.activitati.filter((a) => a.finalizat).length);

  /** @param {SubmitEvent} e */
  async function handleSubmit(e) {
    e.preventDefault();
    if (!textNou.trim()) return;

    await adaugaActivitate(textNou, dataNoua);
    textNou = "";
    dataNoua = "";
  }
</script>

<div class="plan-container">
  <header class="plan-header">
    <span class="subtitle">ORGANIZEAZĂ-ȚI ÎNVĂȚAREA</span>
    <h1>Planul meu de studiu</h1>
  </header>

  <!-- CARDUL DE ADAUGARE -->
  <section class="add-card">
    <h2>O activitate nouă</h2>

    <form class="add-form" onsubmit={handleSubmit}>
      <div class="input-group grow">
        <label for="inp-activitate">Activitate</label>
        <input
          id="inp-activitate"
          type="text"
          placeholder="Ex.: Rezolvă exercițiile despre tablouri"
          bind:value={textNou}
        />
      </div>

      <div class="input-group date-group">
        <label for="inp-data">Termen-limită</label>
        <input
          id="inp-data"
          type="text"
          placeholder="zz.ll.aaaa"
          bind:value={dataNoua}
        />
      </div>

      <button type="submit" class="btn-add">Adaugă activitatea</button>
    </form>
  </section>

  <!-- LISTA DE ACTIVITATI -->
  <section class="list-section">
    <h3 class="list-title">
      Activitățile mele · {finalizate} din {total} finalizate
    </h3>

    <div class="cards-list">
      {#each planState.activitati as item (item.id)}
        <div class="task-card" class:completed={item.finalizat}>
          <label class="task-left">
            <input
              type="checkbox"
              checked={item.finalizat}
              onchange={() => schimbaStatus(item.id)}
            />
            <span class="custom-checkbox">
              {#if item.finalizat}✓{/if}
            </span>
            <span class="task-text">{item.text}</span>
          </label>

          <div class="task-right">
            <span class="task-date">{item.data}</span>
            <button
              class="btn-delete"
              title="Șterge activitatea"
              onclick={() => stergeActivitate(item.id)}
            >
              ✕
            </button>
          </div>
        </div>
      {/each}
    </div>
  </section>
</div>