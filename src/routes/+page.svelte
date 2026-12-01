
<script lang="ts">
  import "../css/acasa.css";

  const clase = [
    {
      numar: "09",
      clasa: "CLASA A IX-A",
      titlu: "Bazele informaticii",
      descriere:
        "Descoperă algoritmii, variabilele și primele structuri de programare.",
      simbol: "</>",
      link: "/capitole?clasa=9",
    },
    {
      numar: "10",
      clasa: "CLASA A X-A",
      titlu: "Gândire algoritmică",
      descriere: "Explorează tablouri, șiruri de caractere și subprograme.",
      simbol: "⌘",
      link: "/capitole?clasa=10",
    },
    {
      numar: "11",
      clasa: "CLASA A XI-A",
      titlu: "Informatică avansată",
      descriere: "Aprofundează algoritmii și dezvoltă-ți gândirea logică.",
      simbol: "✳",
      link: "/capitole?clasa=11",
    },
  ];

  const pagini = [
    {
      icon: "📖",
      titlu: "Capitole",
      descriere: "Materia organizată și ușor de parcurs.",
      link: "/capitole",
    },
    {
      icon: "💻",
      titlu: "Exerciții",
      descriere: "Exersează cu probleme de cod.",
      link: "/exercitii",
    },
    {
      icon: "🧠",
      titlu: "Quiz",
      descriere: "Testează-ți cunoștințele.",
      link: "/quiz",
    },
    {
      icon: "📊",
      titlu: "Progres",
      descriere: "Urmărește evoluția ta.",
      link: "/progres",
    },
    {
      icon: "🗓️",
      titlu: "Plan de studiu",
      descriere: "Organizează-ți timpul de învățare.",
      link: "/plan-studiu",
    },
  ];
</script>

<svelte:head>
  <title>InfoLearn | Învață informatica</title>
  <meta
    name="description"
    content="Învață informatica pentru clasele IX-XI cu InfoLearn."
  />
</svelte:head>

<main class="acasa-container">
  <section class="hero-grid">
    <div class="hero-content">

      <h4 class="hero-title">
        Informatica devine mai simplă
        <span>când înveți interactiv.</span>
      </h4>

      <p class="hero-description">
        Învață informatică pe înțelesul tău, descoperă programarea și exersează prin exemple simple, pas cu pas.
      </p>
    </div>

    <div class="hero-visual">
      <div class="code-window">
        <div class="code-topbar">
          <div class="window-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <span class="code-filename">main.cpp</span>
          <span class="code-language">C++</span>
        </div>

        <div class="code-content">
          <div class="code-line">
            <span class="line-number">01</span>
            <span>
              <span class="code-purple">#include</span>
              <span class="code-yellow">&lt;iostream&gt;</span>
            </span>
          </div>

          <div class="code-line">
            <span class="line-number">02</span>
            <span>
              <span class="code-purple">using namespace</span> std;
            </span>
          </div>

          <div class="code-line">
            <span class="line-number">03</span>
          </div>

          <div class="code-line">
            <span class="line-number">04</span>
            <span>
              <span class="code-blue">int</span> main() {"{"}
            </span>
          </div>

          <div class="code-line">
            <span class="line-number">05</span>
            <span class="indent">
              <span class="code-purple">cout</span> &lt;&lt;
              <span class="code-green">"Hello, InfoLearn!"</span>;
            </span>
          </div>

          <div class="code-line">
            <span class="line-number">06</span>
            <span class="indent">
              <span class="code-purple">return</span>
              <span class="code-yellow">0</span>;
            </span>
          </div>

          <div class="code-line">
            <span class="line-number">07</span>
            <span>{"}"}</span>
          </div>
        </div>
      </div>
    </div>
  </section>


  <section class="section-block platform-section">
    <div class="section-header platform-header">
      <div class="platform-intro">
        <h2 class="section-title">Ce poți face pe InfoLearn?</h2>
      </div>
    </div>

    <div class="pages-grid">
      {#each pagini as pagina}
        <a href={pagina.link} class="page-card">
          <span class="page-icon">{pagina.icon}</span>

          <div class="page-card-content">
            <h3>{pagina.titlu}</h3>
            <p>{pagina.descriere}</p>
          </div>
        </a>
      {/each}
    </div>
  </section>

</main>
