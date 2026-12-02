<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import '../../css/admin.css';
  import {
    authState,
    listAdminUsers,
    createAdminUser,
    updateAdminUser,
    toggleAdminUserRole,
    toggleAdminUserStatus,
    deleteAdminUser
  } from '../../scripts/auth.svelte.js';
  import {
    adminData,
    incarcaDateAdmin,
    getCapitolById,
    adaugaExercitiu,
    editeazaExercitiu,
    stergeExercitiu,
    adaugaQuiz,
    editeazaQuiz,
    stergeQuiz,
    adaugaIntrebareQuiz,
    editeazaIntrebareQuiz,
    stergeIntrebareQuiz
  } from '../../scripts/admin.svelte.js';

  /** @typedef {import('../../scripts/auth.svelte.js').AdminUserItem} AdminUserItem */
  /** @typedef {import('../../scripts/admin.svelte.js').ExercitiuItem} ExercitiuItem */
  /** @typedef {import('../../scripts/admin.svelte.js').QuizItem} QuizItem */
  /** @typedef {import('../../scripts/admin.svelte.js').IntrebareQuizItem} IntrebareQuizItem */

  /** @type {'exercitii' | 'quizuri' | 'utilizatori'} */
  let activeTab = $state('exercitii');

  /** @type {'toate' | 9 | 10 | 11} */
  let filtruClasaEx = $state('toate');
  /** @type {'toate' | number} */
  let filtruCapitolEx = $state('toate');

  /** @type {'toate' | 9 | 10 | 11} */
  let filtruClasaQuiz = $state('toate');
  /** @type {number | null} */
  let expandedQuizId = $state(1);

  /** @type {'toti' | 'ELEV' | 'PROFESOR'} */
  let filtruRolUser = $state('toti');

  /** @type {AdminUserItem[]} */
  let users = $state([]);

  const emailRegex = /^[a-zA-Z]+(?:-[a-zA-Z]+)*\.[a-zA-Z]+(?:-[a-zA-Z]+)*\d{2}@e-uvt\.ro$/;

  /* Modal Exercitiu */
  let exModalOpen = $state(false);
  /** @type {number | null} */
  let exEditingId = $state(null);
  let exCapitolId = $state(6);
  let exTitlu = $state('');
  /** @type {'' | 'Ușor' | 'Mediu' | 'Greu'} */
  let exDificultate = $state('Mediu');
  let exEnunt = $state('');
  let exRaspuns = $state('');
  let exExplicatie = $state('');
  let exFormError = $state('');

  /* Modal Quiz */
  let quizModalOpen = $state(false);
  /** @type {number | null} */
  let quizEditingId = $state(null);
  let quizCapitolId = $state(6);
  let quizTitlu = $state('');
  let quizFormError = $state('');

  /* Modal Intrebare Quiz */
  let qModalOpen = $state(false);
  /** @type {number | null} */
  let qTargetQuizId = $state(null);
  /** @type {number | null} */
  let qEditingId = $state(null);
  let qEnunt = $state('');
  let qVariantaA = $state('');
  let qVariantaB = $state('');
  let qVariantaC = $state('');
  let qVariantaD = $state('');
  /** @type {'A' | 'B' | 'C' | 'D'} */
  let qCorectKey = $state('A');
  let qExplicatie = $state('');
  let qFormError = $state('');

  /* Modal Utilizator */
  let userModalOpen = $state(false);
  /** @type {number | null} */
  let userEditingId = $state(null);
  let userNume = $state('');
  let userEmail = $state('');
  /** @type {'ELEV' | 'PROFESOR'} */
  let userRol = $state('ELEV');
  let userParola = $state('');
  let userFormError = $state('');

  /* Modal Confirmare Stergere */
  /** @type {{ title: string, message: string, onConfirm: () => Promise<void> } | null} */
  let confirmDialog = $state(null);

  onMount(async () => {
    await incarcaDateAdmin();
    users = await listAdminUsers();
  });

  $effect(() => {
    if (authState.initialized && !authState.isAuthenticated) {
      goto('/login');
    }
  });

  /* Statistici Dashboard */
  let totalElevi = $derived(users.filter((u) => u.rol === 'ELEV').length);
  let totalProfesori = $derived(users.filter((u) => u.rol === 'PROFESOR').length);
  let exercitiiCompletate = $derived(
    adminData.exercitii.filter((e) => e.enunt.trim().length > 0 && e.raspuns_corect.trim().length > 0)
      .length
  );
  let totalIntrebari = $derived(
    adminData.quizuri.reduce((sum, q) => sum + q.intrebari.length, 0)
  );

  /* Filtrari */
  let capitoleOptiuniEx = $derived(
    filtruClasaEx === 'toate'
      ? adminData.capitole
      : adminData.capitole.filter((c) => c.clasa === filtruClasaEx)
  );

  let grupuriExercitii = $derived(
    adminData.capitole
      .filter((cap) => filtruClasaEx === 'toate' || cap.clasa === filtruClasaEx)
      .filter((cap) => filtruCapitolEx === 'toate' || cap.id === Number(filtruCapitolEx))
      .map((cap) => ({
        capitol: cap,
        exercitii: adminData.exercitii.filter((ex) => ex.id_capitol === cap.id)
      }))
  );

  let quizuriFiltrate = $derived(
    filtruClasaQuiz === 'toate'
      ? adminData.quizuri
      : adminData.quizuri.filter((q) => q.clasa === filtruClasaQuiz)
  );

  let utilizatoriFiltrati = $derived(
    filtruRolUser === 'toti' ? users : users.filter((u) => u.rol === filtruRolUser)
  );

  /** @param {number} nr */
  function formatClasa(nr) {
    if (nr === 9) return 'CLASA A IX-A';
    if (nr === 10) return 'CLASA A X-A';
    if (nr === 11) return 'CLASA A XI-A';
    return `CLASA A ${nr}-A`;
  }

  /** @param {string} dif */
  function difficultyClass(dif) {
    if (dif === 'Ușor') return 'diff-easy';
    if (dif === 'Mediu') return 'diff-medium';
    if (dif === 'Greu') return 'diff-hard';
    return 'diff-empty';
  }

  /* ===========================
     ACTIUNI EXERCITII
     =========================== */
  /** @param {number | undefined} defaultCapitolId */
  function openCreateExercitiu(defaultCapitolId) {
    exEditingId = null;
    exCapitolId = defaultCapitolId || adminData.capitole[0]?.id || 6;
    exTitlu = '';
    exDificultate = 'Mediu';
    exEnunt = '';
    exRaspuns = '';
    exExplicatie = '';
    exFormError = '';
    exModalOpen = true;
  }

  /** @param {ExercitiuItem} ex */
  function openEditExercitiu(ex) {
    exEditingId = ex.id;
    exCapitolId = ex.id_capitol;
    exTitlu = ex.titlu;
    exDificultate = ex.dificultate || 'Mediu';
    exEnunt = ex.enunt;
    exRaspuns = ex.raspuns_corect;
    exExplicatie = ex.explicatie;
    exFormError = '';
    exModalOpen = true;
  }

  /** @param {SubmitEvent} event */
  async function submitExercitiu(event) {
    event.preventDefault();
    exFormError = '';

    if (!exTitlu.trim()) {
      exFormError = 'Te rugăm să introduci titlul exercițiului.';
      return;
    }

    const payload = {
      id_capitol: Number(exCapitolId),
      titlu: exTitlu,
      dificultate: exDificultate,
      enunt: exEnunt,
      raspuns_corect: exRaspuns,
      explicatie: exExplicatie
    };

    if (exEditingId !== null) {
      await editeazaExercitiu(exEditingId, payload);
    } else {
      await adaugaExercitiu(payload);
    }

    exModalOpen = false;
  }

  /** @param {ExercitiuItem} ex */
  function askDeleteExercitiu(ex) {
    confirmDialog = {
      title: 'Ștergere exercițiu',
      message: `Ești sigur că vrei să ștergi exercițiul „${ex.titlu}”? Această acțiune nu poate fi anulată.`,
      onConfirm: async () => {
        await stergeExercitiu(ex.id);
      }
    };
  }

  /* ===========================
     ACTIUNI QUIZ-URI & INTREBARI
     =========================== */
  function openCreateQuiz() {
    quizEditingId = null;
    quizCapitolId = adminData.capitole[0]?.id || 6;
    quizTitlu = '';
    quizFormError = '';
    quizModalOpen = true;
  }

  /** @param {QuizItem} quiz */
  function openEditQuiz(quiz) {
    quizEditingId = quiz.id;
    quizCapitolId = quiz.id_capitol;
    quizTitlu = quiz.titlu;
    quizFormError = '';
    quizModalOpen = true;
  }

  /** @param {SubmitEvent} event */
  async function submitQuiz(event) {
    event.preventDefault();
    quizFormError = '';

    if (!quizTitlu.trim()) {
      quizFormError = 'Te rugăm să introduci titlul quiz-ului.';
      return;
    }

    const payload = {
      id_capitol: Number(quizCapitolId),
      titlu: quizTitlu
    };

    if (quizEditingId !== null) {
      await editeazaQuiz(quizEditingId, payload);
    } else {
      const created = await adaugaQuiz(payload);
      expandedQuizId = created.id;
    }

    quizModalOpen = false;
  }

  /** @param {QuizItem} quiz */
  function askDeleteQuiz(quiz) {
    confirmDialog = {
      title: 'Ștergere quiz',
      message: `Ești sigur că vrei să ștergi quiz-ul „${quiz.titlu}” și toate întrebările asociate (${quiz.intrebari.length})?`,
      onConfirm: async () => {
        await stergeQuiz(quiz.id);
        if (expandedQuizId === quiz.id) {
          expandedQuizId = null;
        }
      }
    };
  }

  /** @param {number} idQuiz */
  function openCreateIntrebare(idQuiz) {
    qTargetQuizId = idQuiz;
    qEditingId = null;
    qEnunt = '';
    qVariantaA = '';
    qVariantaB = '';
    qVariantaC = '';
    qVariantaD = '';
    qCorectKey = 'A';
    qExplicatie = '';
    qFormError = '';
    qModalOpen = true;
  }

  /**
   * @param {number} idQuiz
   * @param {IntrebareQuizItem} intrebare
   */
  function openEditIntrebare(idQuiz, intrebare) {
    qTargetQuizId = idQuiz;
    qEditingId = intrebare.id;
    qEnunt = intrebare.enunt;
    qVariantaA = intrebare.varianta_a;
    qVariantaB = intrebare.varianta_b;
    qVariantaC = intrebare.varianta_c;
    qVariantaD = intrebare.varianta_d;
    const rawCorect = intrebare.raspuns_corect.trim().toLowerCase();
    if (rawCorect === 'b' || rawCorect === intrebare.varianta_b.trim().toLowerCase()) {
      qCorectKey = 'B';
    } else if (rawCorect === 'c' || rawCorect === intrebare.varianta_c.trim().toLowerCase()) {
      qCorectKey = 'C';
    } else if (rawCorect === 'd' || rawCorect === intrebare.varianta_d.trim().toLowerCase()) {
      qCorectKey = 'D';
    } else {
      qCorectKey = 'A';
    }
    qExplicatie = intrebare.explicatie;
    qFormError = '';
    qModalOpen = true;
  }

  /** @param {SubmitEvent} event */
  async function submitIntrebare(event) {
    event.preventDefault();
    qFormError = '';

    if (qTargetQuizId === null) return;

    if (!qEnunt.trim()) {
      qFormError = 'Te rugăm să introduci enunțul întrebării.';
      return;
    }

    if (!qVariantaA.trim() || !qVariantaB.trim()) {
      qFormError = 'Te rugăm să completezi cel puțin Varianta A și Varianta B.';
      return;
    }

    const mapVariante = {
      A: qVariantaA.trim(),
      B: qVariantaB.trim(),
      C: qVariantaC.trim(),
      D: qVariantaD.trim()
    };

    const raspunsAles = mapVariante[qCorectKey];
    if (!raspunsAles) {
      qFormError = `Varianta ${qCorectKey} selectată ca răspuns corect este goală.`;
      return;
    }

    const payload = {
      enunt: qEnunt,
      varianta_a: qVariantaA,
      varianta_b: qVariantaB,
      varianta_c: qVariantaC,
      varianta_d: qVariantaD,
      raspuns_corect: raspunsAles,
      explicatie: qExplicatie
    };

    if (qEditingId !== null) {
      await editeazaIntrebareQuiz(qTargetQuizId, qEditingId, payload);
    } else {
      await adaugaIntrebareQuiz(qTargetQuizId, payload);
      expandedQuizId = qTargetQuizId;
    }

    qModalOpen = false;
  }

  /**
   * @param {number} idQuiz
   * @param {IntrebareQuizItem} intrebare
   */
  function askDeleteIntrebare(idQuiz, intrebare) {
    confirmDialog = {
      title: 'Ștergere întrebare',
      message: `Ești sigur că vrei să ștergi întrebarea „${intrebare.enunt}”?`,
      onConfirm: async () => {
        await stergeIntrebareQuiz(idQuiz, intrebare.id);
      }
    };
  }

  /* ===========================
     ACTIUNI UTILIZATORI
     =========================== */
  function openCreateUser() {
    userEditingId = null;
    userNume = '';
    userEmail = '';
    userRol = 'ELEV';
    userParola = '';
    userFormError = '';
    userModalOpen = true;
  }

  /** @param {AdminUserItem} u */
  function openEditUser(u) {
    userEditingId = u.id;
    userNume = u.nume;
    userEmail = u.email;
    userRol = u.rol;
    userParola = '';
    userFormError = '';
    userModalOpen = true;
  }

  /** @param {SubmitEvent} event */
  async function submitUser(event) {
    event.preventDefault();
    userFormError = '';

    if (userNume.trim().length < 3) {
      userFormError = 'Numele trebuie să conțină cel puțin 3 caractere.';
      return;
    }

    if (!emailRegex.test(userEmail.trim())) {
      userFormError =
        'Adresa de email trebuie să fie de tipul prenume.numeXX@e-uvt.ro (unde XX sunt 2 cifre).';
      return;
    }

    if (userEditingId === null && userParola.length < 6) {
      userFormError = 'Parola trebuie să conțină cel puțin 6 caractere.';
      return;
    }

    if (userEditingId !== null && userParola.length > 0 && userParola.length < 6) {
      userFormError = 'Noua parolă trebuie să conțină cel puțin 6 caractere.';
      return;
    }

    const res =
      userEditingId === null
        ? await createAdminUser({
            nume: userNume,
            email: userEmail,
            parola: userParola,
            rol: userRol
          })
        : await updateAdminUser(userEditingId, {
            nume: userNume,
            email: userEmail,
            rol: userRol,
            parola: userParola || undefined
          });

    if (!res.ok) {
      userFormError = res.error;
      return;
    }

    users = await listAdminUsers();
    userModalOpen = false;
  }

  /** @param {AdminUserItem} u */
  async function handleToggleRole(u) {
    if (authState.user && authState.user.id === u.id) return;
    const res = await toggleAdminUserRole(u.id);
    if (res.ok) {
      users = await listAdminUsers();
    }
  }

  /** @param {AdminUserItem} u */
  async function handleToggleStatus(u) {
    if (authState.user && authState.user.id === u.id) return;
    const res = await toggleAdminUserStatus(u.id);
    if (res.ok) {
      users = await listAdminUsers();
    }
  }

  /** @param {AdminUserItem} u */
  function askDeleteUser(u) {
    if (authState.user && authState.user.id === u.id) return;
    confirmDialog = {
      title: 'Ștergere cont utilizator',
      message: `Ești sigur că vrei să ștergi contul pentru „${u.nume}” (${u.email})?`,
      onConfirm: async () => {
        const res = await deleteAdminUser(u.id);
        if (res.ok) {
          users = await listAdminUsers();
        }
      }
    };
  }

  async function executeConfirm() {
    if (!confirmDialog) return;
    const action = confirmDialog.onConfirm;
    confirmDialog = null;
    await action();
  }
</script>

<svelte:head>
  <title>InfoLearn | Administrare</title>
</svelte:head>

{#if !authState.initialized}
  <div class="admin-guard-container">
    <p>Se verifică permisiunile...</p>
  </div>
{:else if authState.user?.rol !== 'PROFESOR'}
  <div class="admin-guard-container">
    <div class="admin-restricted-card" role="alert">
      <span class="class-tag">ACCES RESTRICȚIONAT</span>
      <h1>Doar pentru conturile de Profesor</h1>
      <p>
        Pagina de administrare poate fi accesată exclusiv de utilizatorii autentificați cu rolul de <strong>Profesor</strong>.
      </p>
      <a href="/" class="admin-back-btn">Înapoi la pagina principală</a>
    </div>
  </div>
{:else}
  <div class="admin-page">
    <header class="admin-header">
      <div>
        <span class="admin-subtitle">ADMINISTRARE PLATFORMĂ</span>
        <h1>Panou de administrare</h1>
        <p class="admin-lead">
          Gestionează exercițiile, quiz-urile pe capitole și conturile utilizatorilor din platformă.
        </p>
      </div>

      <span class="admin-role-chip">
        Profesor: {authState.user.nume}
      </span>
    </header>

    <!-- SUMAR / DASHBOARD INDICATORI -->
    <section class="stats-grid" aria-label="Indicatori generali">
      <div class="stat-card">
        <span class="stat-label">Utilizatori înregistrați</span>
        <span class="stat-value">{users.length}</span>
        <span class="stat-meta">{totalElevi} elevi · {totalProfesori} profesori</span>
      </div>

      <div class="stat-card">
        <span class="stat-label">Exerciții disponibile</span>
        <span class="stat-value">{adminData.exercitii.length}</span>
        <span class="stat-meta">{exercitiiCompletate} cu conținut completat</span>
      </div>

      <div class="stat-card">
        <span class="stat-label">Quiz-uri configurate</span>
        <span class="stat-value">{adminData.quizuri.length}</span>
        <span class="stat-meta">{totalIntrebari} întrebări în total</span>
      </div>

      <div class="stat-card">
        <span class="stat-label">Capitole active</span>
        <span class="stat-value">{adminData.capitole.length}</span>
        <span class="stat-meta">Clasele IX, X și XI</span>
      </div>
    </section>

    <!-- TAB-URI PRINCIPALE -->
    <div class="admin-tabs" role="tablist" aria-label="Secțiuni administrare">
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'exercitii'}
        class="admin-tab-btn"
        class:active={activeTab === 'exercitii'}
        onclick={() => (activeTab = 'exercitii')}
      >
        <span>Exerciții</span>
        <span class="tab-count">{adminData.exercitii.length}</span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'quizuri'}
        class="admin-tab-btn"
        class:active={activeTab === 'quizuri'}
        onclick={() => (activeTab = 'quizuri')}
      >
        <span>Quiz-uri</span>
        <span class="tab-count">{adminData.quizuri.length}</span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'utilizatori'}
        class="admin-tab-btn"
        class:active={activeTab === 'utilizatori'}
        onclick={() => (activeTab = 'utilizatori')}
      >
        <span>Utilizatori</span>
        <span class="tab-count">{users.length}</span>
      </button>
    </div>

    <!-- TAB 1: EXERCITII -->
    {#if activeTab === 'exercitii'}
      <section aria-label="Gestionare exerciții">
        <div class="section-toolbar">
          <div class="toolbar-filters">
            <button
              type="button"
              class="filter-pill"
              class:active={filtruClasaEx === 'toate'}
              onclick={() => {
                filtruClasaEx = 'toate';
                filtruCapitolEx = 'toate';
              }}
            >
              Toate
            </button>
            <button
              type="button"
              class="filter-pill"
              class:active={filtruClasaEx === 9}
              onclick={() => {
                filtruClasaEx = 9;
                filtruCapitolEx = 'toate';
              }}
            >
              Clasa a IX-a
            </button>
            <button
              type="button"
              class="filter-pill"
              class:active={filtruClasaEx === 10}
              onclick={() => {
                filtruClasaEx = 10;
                filtruCapitolEx = 'toate';
              }}
            >
              Clasa a X-a
            </button>
            <button
              type="button"
              class="filter-pill"
              class:active={filtruClasaEx === 11}
              onclick={() => {
                filtruClasaEx = 11;
                filtruCapitolEx = 'toate';
              }}
            >
              Clasa a XI-a
            </button>

            <select
              class="toolbar-select"
              aria-label="Filtrează după capitol"
              bind:value={filtruCapitolEx}
            >
              <option value="toate">Toate capitolele</option>
              {#each capitoleOptiuniEx as cap (cap.id)}
                <option value={cap.id}>{cap.titlu}</option>
              {/each}
            </select>
          </div>

          <button
            type="button"
            class="btn-primary-action"
            onclick={() =>
              openCreateExercitiu(
                filtruCapitolEx === 'toate' ? capitoleOptiuniEx[0]?.id : Number(filtruCapitolEx)
              )
            }
          >
            + Adaugă exercițiu
          </button>
        </div>

        <div class="chapter-groups">
          {#each grupuriExercitii as grup (grup.capitol.id)}
            <div class="chapter-group-card">
              <div class="chapter-group-header">
                <div class="chapter-group-meta">
                  <span class="class-tag">{formatClasa(grup.capitol.clasa)}</span>
                  <h2>{grup.capitol.titlu}</h2>
                  <span class="count-pill">
                    ({grup.exercitii.length} {grup.exercitii.length === 1 ? 'exercițiu' : 'exerciții'})
                  </span>
                </div>

                <button
                  type="button"
                  class="btn-secondary-action"
                  onclick={() => openCreateExercitiu(grup.capitol.id)}
                >
                  + Adaugă în capitol
                </button>
              </div>

              {#if grup.exercitii.length === 0}
                <div class="empty-state-box">
                  Nu există exerciții în acest capitol momentan.
                </div>
              {:else}
                <div class="items-stack">
                  {#each grup.exercitii as ex (ex.id)}
                    {@const esteComplet = Boolean(ex.enunt.trim() && ex.raspuns_corect.trim())}
                    <article class="admin-item-row">
                      <div class="item-main">
                        <div class="item-title-line">
                          <h3 class="item-title">{ex.titlu}</h3>
                          <span class="diff-badge {difficultyClass(ex.dificultate)}">
                            {ex.dificultate || 'Dificultate nesetată'}
                          </span>
                          <span
                            class="status-pill"
                            class:status-complete={esteComplet}
                            class:status-incomplete={!esteComplet}
                          >
                            {esteComplet ? 'Completat' : 'Fără conținut'}
                          </span>
                        </div>

                        {#if ex.enunt.trim()}
                          <p class="item-preview">{ex.enunt}</p>
                        {:else}
                          <p class="item-preview empty-hint">
                            Enunțul, răspunsul corect și explicația nu au fost completate încă.
                          </p>
                        {/if}
                      </div>

                      <div class="item-actions">
                        <button
                          type="button"
                          class="btn-secondary-action"
                          onclick={() => openEditExercitiu(ex)}
                        >
                          Editează
                        </button>
                        <button
                          type="button"
                          class="btn-danger-action"
                          onclick={() => askDeleteExercitiu(ex)}
                        >
                          Șterge
                        </button>
                      </div>
                    </article>
                  {/each}
                </div>
              {/if}
            </div>
          {/each}
        </div>
      </section>

    <!-- TAB 2: QUIZ-URI -->
    {:else if activeTab === 'quizuri'}
      <section aria-label="Gestionare quiz-uri">
        <div class="section-toolbar">
          <div class="toolbar-filters">
            <button
              type="button"
              class="filter-pill"
              class:active={filtruClasaQuiz === 'toate'}
              onclick={() => (filtruClasaQuiz = 'toate')}
            >
              Toate
            </button>
            <button
              type="button"
              class="filter-pill"
              class:active={filtruClasaQuiz === 9}
              onclick={() => (filtruClasaQuiz = 9)}
            >
              Clasa a IX-a
            </button>
            <button
              type="button"
              class="filter-pill"
              class:active={filtruClasaQuiz === 10}
              onclick={() => (filtruClasaQuiz = 10)}
            >
              Clasa a X-a
            </button>
            <button
              type="button"
              class="filter-pill"
              class:active={filtruClasaQuiz === 11}
              onclick={() => (filtruClasaQuiz = 11)}
            >
              Clasa a XI-a
            </button>
          </div>

          <button type="button" class="btn-primary-action" onclick={openCreateQuiz}>
            + Adaugă quiz
          </button>
        </div>

        <div class="quiz-admin-list">
          {#each quizuriFiltrate as quiz (quiz.id)}
            {@const cap = getCapitolById(quiz.id_capitol)}
            {@const isExpanded = expandedQuizId === quiz.id}
            <article class="quiz-admin-card">
              <div class="quiz-admin-top">
                <div class="quiz-admin-info">
                  <div class="quiz-admin-badges">
                    <span class="class-tag">{formatClasa(quiz.clasa)} · {cap.titlu}</span>
                    <span
                      class="status-pill"
                      class:status-complete={quiz.intrebari.length > 0}
                      class:status-incomplete={quiz.intrebari.length === 0}
                    >
                      {quiz.intrebari.length}
                      {quiz.intrebari.length === 1 ? ' întrebare' : ' întrebări'}
                    </span>
                  </div>
                  <h2>{quiz.titlu}</h2>
                </div>

                <div class="item-actions">
                  <button
                    type="button"
                    class="btn-secondary-action"
                    onclick={() => (expandedQuizId = isExpanded ? null : quiz.id)}
                  >
                    {isExpanded ? 'Ascunde întrebările' : 'Gestionează întrebările'}
                  </button>
                  <button
                    type="button"
                    class="btn-secondary-action"
                    onclick={() => openCreateIntrebare(quiz.id)}
                  >
                    + Adaugă întrebare
                  </button>
                  <button
                    type="button"
                    class="btn-secondary-action"
                    onclick={() => openEditQuiz(quiz)}
                  >
                    Editează quiz
                  </button>
                  <button
                    type="button"
                    class="btn-danger-action"
                    onclick={() => askDeleteQuiz(quiz)}
                  >
                    Șterge
                  </button>
                </div>
              </div>

              {#if isExpanded}
                <div class="questions-panel">
                  <div class="questions-header">
                    <h3>Întrebările quiz-ului ({quiz.intrebari.length})</h3>
                    <button
                      type="button"
                      class="btn-secondary-action"
                      onclick={() => openCreateIntrebare(quiz.id)}
                    >
                      + Adaugă întrebare
                    </button>
                  </div>

                  {#if quiz.intrebari.length === 0}
                    <div class="empty-state-box">
                      Acest quiz nu are încă întrebări adăugate. Apasă „+ Adaugă întrebare” pentru a completa conținutul.
                    </div>
                  {:else}
                    <div class="items-stack">
                      {#each quiz.intrebari as intrebare, idx (intrebare.id)}
                        <div class="question-admin-card">
                          <div class="question-top-row">
                            <p class="question-title">
                              #{idx + 1}. {intrebare.enunt}
                            </p>
                            <div class="item-actions">
                              <button
                                type="button"
                                class="btn-secondary-action"
                                onclick={() => openEditIntrebare(quiz.id, intrebare)}
                              >
                                Editează
                              </button>
                              <button
                                type="button"
                                class="btn-danger-action"
                                onclick={() => askDeleteIntrebare(quiz.id, intrebare)}
                              >
                                Șterge
                              </button>
                            </div>
                          </div>

                          {#if intrebare.varianta_a || intrebare.varianta_b || intrebare.varianta_c || intrebare.varianta_d}
                            <div class="options-grid">
                              {#each [
                                { key: 'A', val: intrebare.varianta_a },
                                { key: 'B', val: intrebare.varianta_b },
                                { key: 'C', val: intrebare.varianta_c },
                                { key: 'D', val: intrebare.varianta_d }
                              ] as opt}
                                {#if opt.val}
                                  <div
                                    class="option-chip"
                                    class:is-correct={
                                      opt.val.trim().toLowerCase() ===
                                      intrebare.raspuns_corect.trim().toLowerCase()
                                    }
                                  >
                                    <strong>{opt.key}:</strong> {opt.val}
                                  </div>
                                {/if}
                              {/each}
                            </div>
                          {/if}

                          <div class="question-meta">
                            <div>
                              <strong>Răspuns corect:</strong> {intrebare.raspuns_corect}
                            </div>
                            {#if intrebare.explicatie}
                              <div>
                                <strong>Explicație / Feedback:</strong> {intrebare.explicatie}
                              </div>
                            {/if}
                          </div>
                        </div>
                      {/each}
                    </div>
                  {/if}
                </div>
              {/if}
            </article>
          {/each}
        </div>
      </section>

    <!-- TAB 3: UTILIZATORI -->
    {:else}
      <section aria-label="Gestionare utilizatori">
        <div class="section-toolbar">
          <div class="toolbar-filters">
            <button
              type="button"
              class="filter-pill"
              class:active={filtruRolUser === 'toti'}
              onclick={() => (filtruRolUser = 'toti')}
            >
              Toți ({users.length})
            </button>
            <button
              type="button"
              class="filter-pill"
              class:active={filtruRolUser === 'ELEV'}
              onclick={() => (filtruRolUser = 'ELEV')}
            >
              Elevi ({totalElevi})
            </button>
            <button
              type="button"
              class="filter-pill"
              class:active={filtruRolUser === 'PROFESOR'}
              onclick={() => (filtruRolUser = 'PROFESOR')}
            >
              Profesori ({totalProfesori})
            </button>
          </div>

          <button type="button" class="btn-primary-action" onclick={openCreateUser}>
            + Adaugă utilizator
          </button>
        </div>

        <div class="users-card">
          <div class="users-table-wrap">
            <table class="users-table">
              <thead>
                <tr>
                  <th>Nume</th>
                  <th>Email</th>
                  <th>Rol curent</th>
                  <th>Status</th>
                  <th>Acțiuni</th>
                </tr>
              </thead>
              <tbody>
                {#each utilizatoriFiltrati as u (u.id)}
                  {@const isSelf = authState.user?.id === u.id}
                  <tr>
                    <td class="user-name-cell">
                      {u.nume}
                      {#if isSelf}
                        <span class="self-tag">Contul tău</span>
                      {/if}
                    </td>
                    <td>{u.email}</td>
                    <td>
                      <span
                        class="role-badge"
                        class:role-profesor={u.rol === 'PROFESOR'}
                        class:role-elev={u.rol === 'ELEV'}
                      >
                        {u.rol === 'PROFESOR' ? 'Profesor' : 'Elev'}
                      </span>
                    </td>
                    <td>
                      <span
                        class="status-pill"
                        class:diff-easy={u.activ}
                        class:diff-hard={!u.activ}
                      >
                        {u.activ ? 'Activ' : 'Dezactivat'}
                      </span>
                    </td>
                    <td>
                      <div class="item-actions">
                        <button
                          type="button"
                          class="btn-secondary-action"
                          disabled={isSelf}
                          title={isSelf
                            ? 'Nu îți poți schimba propriul rol din sesiunea curentă'
                            : 'Schimbă rolul'}
                          onclick={() => handleToggleRole(u)}
                        >
                          {u.rol === 'PROFESOR' ? 'Setează Elev' : 'Setează Profesor'}
                        </button>
                        <button
                          type="button"
                          class="btn-secondary-action"
                          onclick={() => openEditUser(u)}
                        >
                          Editează
                        </button>
                        <button
                          type="button"
                          class="btn-secondary-action"
                          disabled={isSelf}
                          onclick={() => handleToggleStatus(u)}
                        >
                          {u.activ ? 'Dezactivează' : 'Activează'}
                        </button>
                        <button
                          type="button"
                          class="btn-danger-action"
                          disabled={isSelf}
                          onclick={() => askDeleteUser(u)}
                        >
                          Șterge
                        </button>
                      </div>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    {/if}
  </div>

  <!-- MODAL EXERCITIU -->
  {#if exModalOpen}
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Formular exercițiu">
      <div class="modal-card">
        <div class="modal-header">
          <h2>{exEditingId !== null ? 'Editează exercițiul' : 'Adaugă exercițiu nou'}</h2>
          <button
            type="button"
            class="modal-close-btn"
            aria-label="Închide"
            onclick={() => (exModalOpen = false)}
          >
            ✕
          </button>
        </div>

        {#if exFormError}
          <div class="modal-error" role="alert">{exFormError}</div>
        {/if}

        <form class="modal-form" onsubmit={submitExercitiu} novalidate>
          <div class="modal-two-cols">
            <div class="modal-field">
              <label for="ex-capitol">Capitol</label>
              <select id="ex-capitol" bind:value={exCapitolId}>
                {#each adminData.capitole as cap (cap.id)}
                  <option value={cap.id}>
                    Clasa a {cap.clasa}-a · {cap.titlu}
                  </option>
                {/each}
              </select>
            </div>

            <div class="modal-field">
              <label for="ex-dificultate">Dificultate</label>
              <select id="ex-dificultate" bind:value={exDificultate}>
                <option value="">Nesetată</option>
                <option value="Ușor">Ușor</option>
                <option value="Mediu">Mediu</option>
                <option value="Greu">Greu</option>
              </select>
            </div>
          </div>

          <div class="modal-field">
            <label for="ex-titlu">Titlu exercițiu</label>
            <input
              id="ex-titlu"
              type="text"
              placeholder="Ex.: Algoritmi și pseudocod"
              bind:value={exTitlu}
            />
          </div>

          <div class="modal-field">
            <label for="ex-enunt">Enunțul problemei</label>
            <textarea
              id="ex-enunt"
              placeholder="Descrie cerința problemei pentru elevi..."
              bind:value={exEnunt}
            ></textarea>
          </div>

          <div class="modal-field">
            <label for="ex-raspuns">Răspuns corect / Rezolvare oficială</label>
            <textarea
              id="ex-raspuns"
              class="mono-input"
              placeholder="Cod C++ sau rezolvarea oficială..."
              bind:value={exRaspuns}
            ></textarea>
          </div>

          <div class="modal-field">
            <label for="ex-explicatie">Explicație / Indicație</label>
            <textarea
              id="ex-explicatie"
              placeholder="Indicație sau explicație pentru elevi..."
              bind:value={exExplicatie}
            ></textarea>
          </div>

          <div class="modal-actions">
            <button
              type="button"
              class="btn-secondary-action"
              onclick={() => (exModalOpen = false)}
            >
              Anulează
            </button>
            <button type="submit" class="btn-primary-action">
              {exEditingId !== null ? 'Salvează modificările' : 'Adaugă exercițiul'}
            </button>
          </div>
        </form>
      </div>
    </div>
  {/if}

  <!-- MODAL QUIZ -->
  {#if quizModalOpen}
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Formular quiz">
      <div class="modal-card">
        <div class="modal-header">
          <h2>{quizEditingId !== null ? 'Editează quiz-ul' : 'Adaugă quiz nou'}</h2>
          <button
            type="button"
            class="modal-close-btn"
            aria-label="Închide"
            onclick={() => (quizModalOpen = false)}
          >
            ✕
          </button>
        </div>

        {#if quizFormError}
          <div class="modal-error" role="alert">{quizFormError}</div>
        {/if}

        <form class="modal-form" onsubmit={submitQuiz} novalidate>
          <div class="modal-field">
            <label for="quiz-capitol">Capitol</label>
            <select id="quiz-capitol" bind:value={quizCapitolId}>
              {#each adminData.capitole as cap (cap.id)}
                <option value={cap.id}>
                  Clasa a {cap.clasa}-a · {cap.titlu}
                </option>
              {/each}
            </select>
          </div>

          <div class="modal-field">
            <label for="quiz-titlu">Titlu quiz</label>
            <input
              id="quiz-titlu"
              type="text"
              placeholder="Ex.: Structuri de control"
              bind:value={quizTitlu}
            />
          </div>

          <div class="modal-actions">
            <button
              type="button"
              class="btn-secondary-action"
              onclick={() => (quizModalOpen = false)}
            >
              Anulează
            </button>
            <button type="submit" class="btn-primary-action">
              {quizEditingId !== null ? 'Salvează modificările' : 'Adaugă quiz-ul'}
            </button>
          </div>
        </form>
      </div>
    </div>
  {/if}

  <!-- MODAL INTREBARE QUIZ -->
  {#if qModalOpen}
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Formular întrebare">
      <div class="modal-card">
        <div class="modal-header">
          <h2>{qEditingId !== null ? 'Editează întrebarea' : 'Adaugă întrebare nouă'}</h2>
          <button
            type="button"
            class="modal-close-btn"
            aria-label="Închide"
            onclick={() => (qModalOpen = false)}
          >
            ✕
          </button>
        </div>

        {#if qFormError}
          <div class="modal-error" role="alert">{qFormError}</div>
        {/if}

        <form class="modal-form" onsubmit={submitIntrebare} novalidate>
          <div class="modal-field">
            <label for="q-enunt">Enunțul întrebării</label>
            <textarea
              id="q-enunt"
              placeholder="Scrie întrebarea pentru quiz..."
              bind:value={qEnunt}
            ></textarea>
          </div>

          <div class="modal-two-cols">
            <div class="modal-field">
              <label for="q-var-a">Varianta A</label>
              <input id="q-var-a" type="text" placeholder="Varianta A" bind:value={qVariantaA} />
            </div>
            <div class="modal-field">
              <label for="q-var-b">Varianta B</label>
              <input id="q-var-b" type="text" placeholder="Varianta B" bind:value={qVariantaB} />
            </div>
            <div class="modal-field">
              <label for="q-var-c">Varianta C</label>
              <input id="q-var-c" type="text" placeholder="Varianta C" bind:value={qVariantaC} />
            </div>
            <div class="modal-field">
              <label for="q-var-d">Varianta D</label>
              <input id="q-var-d" type="text" placeholder="Varianta D" bind:value={qVariantaD} />
            </div>
          </div>

          <div class="modal-field">
            <label for="q-corect-key">Varianta corectă (alegere multiplă)</label>
            <select id="q-corect-key" bind:value={qCorectKey}>
              <option value="A">Varianta A{qVariantaA.trim() ? `: ${qVariantaA.trim()}` : ''}</option>
              <option value="B">Varianta B{qVariantaB.trim() ? `: ${qVariantaB.trim()}` : ''}</option>
              <option value="C">Varianta C{qVariantaC.trim() ? `: ${qVariantaC.trim()}` : ''}</option>
              <option value="D">Varianta D{qVariantaD.trim() ? `: ${qVariantaD.trim()}` : ''}</option>
            </select>
          </div>

          <div class="modal-field">
            <label for="q-explicatie">Feedback / Explicație pentru răspuns greșit</label>
            <textarea
              id="q-explicatie"
              placeholder="Explicația afișată elevului după verificare..."
              bind:value={qExplicatie}
            ></textarea>
          </div>

          <div class="modal-actions">
            <button
              type="button"
              class="btn-secondary-action"
              onclick={() => (qModalOpen = false)}
            >
              Anulează
            </button>
            <button type="submit" class="btn-primary-action">
              {qEditingId !== null ? 'Salvează întrebarea' : 'Adaugă întrebarea'}
            </button>
          </div>
        </form>
      </div>
    </div>
  {/if}

  <!-- MODAL UTILIZATOR -->
  {#if userModalOpen}
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Formular utilizator">
      <div class="modal-card">
        <div class="modal-header">
          <h2>{userEditingId !== null ? 'Editează utilizatorul' : 'Adaugă utilizator nou'}</h2>
          <button
            type="button"
            class="modal-close-btn"
            aria-label="Închide"
            onclick={() => (userModalOpen = false)}
          >
            ✕
          </button>
        </div>

        {#if userFormError}
          <div class="modal-error" role="alert">{userFormError}</div>
        {/if}

        <form class="modal-form" onsubmit={submitUser} novalidate>
          <div class="modal-field">
            <label for="u-nume">Nume complet</label>
            <input
              id="u-nume"
              type="text"
              placeholder="Ex.: Popescu Andrei"
              bind:value={userNume}
            />
          </div>

          <div class="modal-field">
            <label for="u-email">Email</label>
            <input
              id="u-email"
              type="email"
              placeholder="prenume.nume00@e-uvt.ro"
              bind:value={userEmail}
            />
          </div>

          <div class="modal-two-cols">
            <div class="modal-field">
              <label for="u-rol">Rol</label>
              <select
                id="u-rol"
                bind:value={userRol}
                disabled={userEditingId !== null && authState.user?.id === userEditingId}
              >
                <option value="ELEV">Elev</option>
                <option value="PROFESOR">Profesor</option>
              </select>
            </div>

            <div class="modal-field">
              <label for="u-parola">
                {userEditingId !== null ? 'Parolă nouă (opțional)' : 'Parolă'}
              </label>
              <input
                id="u-parola"
                type="password"
                placeholder={userEditingId !== null ? 'Lasă gol pentru a păstra' : 'Minim 6 caractere'}
                bind:value={userParola}
              />
            </div>
          </div>

          <div class="modal-actions">
            <button
              type="button"
              class="btn-secondary-action"
              onclick={() => (userModalOpen = false)}
            >
              Anulează
            </button>
            <button type="submit" class="btn-primary-action">
              {userEditingId !== null ? 'Salvează modificările' : 'Adaugă utilizatorul'}
            </button>
          </div>
        </form>
      </div>
    </div>
  {/if}

  <!-- MODAL CONFIRMARE STERGERE -->
  {#if confirmDialog}
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label={confirmDialog.title}>
      <div class="modal-card confirm-card">
        <div class="modal-header">
          <h2>{confirmDialog.title}</h2>
          <button
            type="button"
            class="modal-close-btn"
            aria-label="Închide"
            onclick={() => (confirmDialog = null)}
          >
            ✕
          </button>
        </div>

        <p class="item-preview">{confirmDialog.message}</p>

        <div class="modal-actions" style="margin-top: 1.25rem;">
          <button
            type="button"
            class="btn-secondary-action"
            onclick={() => (confirmDialog = null)}
          >
            Anulează
          </button>
          <button type="button" class="btn-danger-action" onclick={executeConfirm}>
            Confirmă ștergerea
          </button>
        </div>
      </div>
    </div>
  {/if}
{/if}
