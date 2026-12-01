<script lang="ts">
    import { onMount } from "svelte";
    import { page } from "$app/state";
    import { incarcaCapitolePeClasa } from "../../scripts/capitole.js";
    import "../../css/capitole.css";

    interface Capitol {
        id: number;
        numar: string;
        titlu: string;
    }

    const aniStructura = [
        {
            clasa: 9,
            eticheta: "CLASA A IX-A",
            titlu: "Bazele informaticii",
        },
        {
            clasa: 10,
            eticheta: "CLASA A X-A",
            titlu: "Structuri de date",
        },
        {
            clasa: 11,
            eticheta: "CLASA A XI-A",
            titlu: "Informatică avansată",
        },
    ];

    let anDeschis = $state<number | null>(9);
    let capitolePeAni = $state<Record<number, Capitol[]>>({});
    let seIncarca = $state<boolean>(false);

    async function toggleAn(clasa: number) {
        if (anDeschis === clasa) {
            anDeschis = null;
            return;
        }

        anDeschis = clasa;

        if (!capitolePeAni[clasa]) {
            seIncarca = true;

            const lista = await incarcaCapitolePeClasa(clasa);

            capitolePeAni = {
                ...capitolePeAni,
                [clasa]: lista,
            };

            seIncarca = false;
        }
    }

    onMount(async () => {
        const paramClasa = Number(page.url.searchParams.get("clasa"));

        const clasaInitiala = [9, 10, 11].includes(paramClasa) ? paramClasa : 9;

        anDeschis = clasaInitiala;
        seIncarca = true;

        const lista = await incarcaCapitolePeClasa(clasaInitiala);

        capitolePeAni = {
            [clasaInitiala]: lista,
        };

        seIncarca = false;
    });
</script>

<main class="capitole-container">
    <header class="capitole-header">
        <h1 class="capitole-title">Capitole de studiu</h1>
    </header>

    <section class="ani-accordion">
        {#each aniStructura as an}
            {@const esteDeschis = anDeschis === an.clasa}

            <div class="an-panel" class:open={esteDeschis}>
                <button
                    type="button"
                    class="an-header-btn"
                    aria-expanded={esteDeschis}
                    onclick={() => toggleAn(an.clasa)}
                >
                    <div class="an-left">
                        <span class="an-chevron">
                            {esteDeschis ? "▾" : "▸"}
                        </span>

                        <div>
                            <p class="an-badge">{an.eticheta}</p>
                            <h2 class="an-titlu">{an.titlu}</h2>
                        </div>
                    </div>

                    <span class="an-status-pill">
                        {esteDeschis ? "Restrânge" : "Deschide"}
                    </span>
                </button>

                {#if esteDeschis}
                    <div class="an-body">
                        {#if seIncarca && !capitolePeAni[an.clasa]}
                            <p class="loading-text">Se încarcă capitolele...</p>
                        {:else}
                            <div class="subcapitole-list">
                                {#each capitolePeAni[an.clasa] || [] as cap}
                                    <div class="subcapitol-item">
                                        <div class="subcapitol-row">
                                            <div class="subcapitol-main">
                                                <span class="subcapitol-nr">
                                                    {cap.numar}
                                                </span>

                                                <h3 class="subcapitol-titlu">
                                                    {cap.titlu}
                                                </h3>
                                            </div>

                                            <div class="subcapitol-actions">
                                                <a
                                                    href="/capitole/{cap.id}"
                                                    class="btn-lectie"
                                                >
                                                    Lecție
                                                </a>

                                                <a
                                                    href="/capitole/{cap.id}/exercitii"
                                                    class="btn-exercitii"
                                                >
                                                    Exerciții
                                                </a>

                                                <a
                                                    href="/quiz?capitol={cap.id}&clasa={an.clasa}"
                                                    class="btn-quiz"
                                                >
                                                    Quiz
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                {/each}
                            </div>
                        {/if}
                    </div>
                {/if}
            </div>
        {/each}
    </section>
</main>
