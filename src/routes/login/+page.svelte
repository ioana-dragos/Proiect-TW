<script>
  import { goto } from '$app/navigation';
  import '../../css/login.css';
  import { authState, login, register } from '../../scripts/auth.svelte.js';

  /** @type {'login' | 'register'} */
  let mode = $state('login');

  let nume = $state('');
  let email = $state('');
  let parola = $state('');
  /** @type {'' | 'ELEV' | 'PROFESOR'} */
  let rol = $state('');
  let pastreazaConectat = $state(false);
  let showPassword = $state(false);
  let isSubmitting = $state(false);
  let serverError = $state('');

  /** @type {{ nume?: string, email?: string, parola?: string, rol?: string }} */
  let fieldErrors = $state({});

  const emailRegex = /^[a-zA-Z]+(?:-[a-zA-Z]+)*\.[a-zA-Z]+(?:-[a-zA-Z]+)*\d{2}@e-uvt\.ro$/;

  /** @param {'login' | 'register'} nextMode */
  function switchMode(nextMode) {
    if (mode === nextMode) return;
    mode = nextMode;
    fieldErrors = {};
    serverError = '';
    showPassword = false;
  }

  /** @param {'nume' | 'email' | 'parola' | 'rol'} field */
  function clearFieldError(field) {
    if (fieldErrors[field]) {
      fieldErrors = { ...fieldErrors, [field]: undefined };
    }
    if (serverError) {
      serverError = '';
    }
  }

  /** @param {'ELEV' | 'PROFESOR'} selectedRole */
  function selectRole(selectedRole) {
    rol = selectedRole;
    clearFieldError('rol');
  }

  function validateForm() {
    /** @type {{ nume?: string, email?: string, parola?: string, rol?: string }} */
    const errors = {};

    if (mode === 'register') {
      const cleanName = nume.trim();
      if (!cleanName) {
        errors.nume = 'Te rugăm să introduci numele complet.';
      } else if (cleanName.length < 3) {
        errors.nume = 'Numele trebuie să conțină cel puțin 3 caractere.';
      }

      if (rol !== 'ELEV' && rol !== 'PROFESOR') {
        errors.rol = 'Te rugăm să selectezi rolul (Elev sau Profesor).';
      }
    }

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      errors.email = 'Te rugăm să introduci adresa de email.';
    } else if (!emailRegex.test(cleanEmail)) {
      errors.email =
        'Adresa de email trebuie să fie de tipul prenume.numeXX@e-uvt.ro (unde XX sunt 2 cifre).';
    }

    if (!parola) {
      errors.parola = 'Te rugăm să introduci parola.';
    } else if (mode === 'register' && parola.length < 6) {
      errors.parola = 'Parola trebuie să conțină cel puțin 6 caractere.';
    }

    fieldErrors = errors;
    return Object.keys(errors).length === 0;
  }

  /** @param {SubmitEvent} event */
  async function handleSubmit(event) {
    event.preventDefault();
    serverError = '';

    if (!validateForm()) return;

    isSubmitting = true;
    try {
      const result =
        mode === 'login'
          ? await login({ email, parola, pastreazaConectat })
          : await register({
              nume,
              email,
              parola,
              rol: rol === 'PROFESOR' ? 'PROFESOR' : 'ELEV'
            });

      if (!result.ok) {
        serverError = result.error;
        return;
      }

      await goto('/');
    } finally {
      isSubmitting = false;
    }
  }

  /**
   * @param {string} demoEmail
   * @param {string} demoParola
   */
  function fillDemoAccount(demoEmail, demoParola) {
    mode = 'login';
    email = demoEmail;
    parola = demoParola;
    fieldErrors = {};
    serverError = '';
  }
</script>

<svelte:head>
  <title>InfoLearn | {mode === 'login' ? 'Conectare' : 'Înregistrare'}</title>
</svelte:head>

<section class="auth-page">
  <div class="auth-left-panel">
    <div class="auth-brand-panel">
      <div class="auth-brand-top">
        <span class="auth-logo-mark">&lt;/&gt;</span>
        <span class="auth-logo-text">InfoLearn</span>
      </div>

      <span class="auth-badge">Clasele IX – XI · Informatică C++</span>

      <h1 class="auth-hero-title">
        Platformă Educațională de <span>Informatică pentru Liceu</span>
      </h1>

      <p class="auth-hero-description">
        Pregătește-te eficient pentru Bacalaureat și Olimpiadă cu lecții structurate pe capitole, exerciții interactive de cod, quiz-uri cu explicații detaliate și un plan personalizat de studiu.
      </p>

      <div class="auth-code-card" aria-hidden="true">
        <div class="auth-code-topbar">
          <div class="auth-window-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <span class="auth-code-filename">pregatire.cpp</span>
          <span class="auth-code-lang">C++</span>
        </div>

        <div class="auth-code-body">
          <div class="auth-code-line">
            <span class="auth-line-no">01</span>
            <span><span class="code-purple">#include</span> <span class="code-yellow">&lt;iostream&gt;</span></span>
          </div>
          <div class="auth-code-line">
            <span class="auth-line-no">02</span>
            <span><span class="code-blue">int</span> main() &#123;</span>
          </div>
          <div class="auth-code-line">
            <span class="auth-line-no">03</span>
            <span>  <span class="code-purple">bool</span> bac = <span class="code-yellow">true</span>, olimpiada = <span class="code-yellow">true</span>;</span>
          </div>
          <div class="auth-code-line">
            <span class="auth-line-no">04</span>
            <span>  <span class="code-purple">if</span> (bac &amp;&amp; olimpiada)</span>
          </div>
          <div class="auth-code-line">
            <span class="auth-line-no">05</span>
            <span>    std::cout &lt;&lt; <span class="code-green">"Succes pe InfoLearn!"</span>;</span>
          </div>
          <div class="auth-code-line">
            <span class="auth-line-no">06</span>
            <span>&#125;</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="auth-right-panel">
    <div class="auth-card">
      <div class="auth-tabs" role="tablist" aria-label="Mod autentificare">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'login'}
          class="auth-tab"
          class:active={mode === 'login'}
          onclick={() => switchMode('login')}
        >
          Conectare
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'register'}
          class="auth-tab"
          class:active={mode === 'register'}
          onclick={() => switchMode('register')}
        >
          Înregistrare
        </button>
      </div>

      {#if authState.isAuthenticated && authState.user}
        <div class="auth-session-notice">
          <span>Ești deja conectat ca <strong>{authState.user.nume}</strong>.</span>
          <a href="/" class="auth-session-link">Mergi la Acasă →</a>
        </div>
      {/if}

      <div class="auth-card-header">
        <h2>{mode === 'login' ? 'Conectare în cont' : 'Creare cont nou'}</h2>
        <p>
          {mode === 'login'
            ? 'Introdu adresa de email și parola pentru a accesa lecțiile și quiz-urile.'
            : 'Completează datele de mai jos și alege tipul de cont.'}
        </p>
      </div>

      {#if serverError}
        <div class="auth-alert-error" role="alert">
          {serverError}
        </div>
      {/if}

      <form class="auth-form" onsubmit={handleSubmit} novalidate>
        {#if mode === 'register'}
          <div class="auth-field">
            <label for="auth-nume">Nume</label>
            <input
              id="auth-nume"
              type="text"
              autocomplete="name"
              placeholder="Ex.: Popescu Andrei"
              class:input-error={Boolean(fieldErrors.nume)}
              aria-invalid={Boolean(fieldErrors.nume)}
              bind:value={nume}
              oninput={() => clearFieldError('nume')}
            />
            {#if fieldErrors.nume}
              <span class="field-error-text">{fieldErrors.nume}</span>
            {/if}
          </div>

          <div class="auth-field">
            <span class="field-label-text" id="auth-rol-label">Rol</span>
            <div
              class="role-options"
              class:role-error={Boolean(fieldErrors.rol)}
              role="radiogroup"
              aria-labelledby="auth-rol-label"
            >
              <button
                type="button"
                role="radio"
                aria-checked={rol === 'ELEV'}
                class="role-option"
                class:active={rol === 'ELEV'}
                onclick={() => selectRole('ELEV')}
              >
                <span class="role-option-title">Elev</span>
                <span class="role-option-desc">Lecții, exerciții, quiz-uri</span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={rol === 'PROFESOR'}
                class="role-option"
                class:active={rol === 'PROFESOR'}
                onclick={() => selectRole('PROFESOR')}
              >
                <span class="role-option-title">Profesor</span>
                <span class="role-option-desc">Include acces Administrare</span>
              </button>
            </div>
            {#if fieldErrors.rol}
              <span class="field-error-text">{fieldErrors.rol}</span>
            {/if}
          </div>
        {/if}

        <div class="auth-field">
          <label for="auth-email">Email</label>
          <input
            id="auth-email"
            type="email"
            autocomplete="email"
            placeholder="prenume.nume00@e-uvt.ro"
            class:input-error={Boolean(fieldErrors.email)}
            aria-invalid={Boolean(fieldErrors.email)}
            bind:value={email}
            oninput={() => clearFieldError('email')}
          />
          {#if fieldErrors.email}
            <span class="field-error-text">{fieldErrors.email}</span>
          {/if}
        </div>

        <div class="auth-field">
          <label for="auth-parola">Parolă</label>
          <div class="auth-input-wrap">
            <input
              id="auth-parola"
              type={showPassword ? 'text' : 'password'}
              autocomplete={mode === 'login' ? 'current-password' : 'new-password'}
              placeholder={mode === 'login' ? 'Introdu parola' : 'Minim 6 caractere'}
              class:input-error={Boolean(fieldErrors.parola)}
              aria-invalid={Boolean(fieldErrors.parola)}
              bind:value={parola}
              oninput={() => clearFieldError('parola')}
            />
            <button
              type="button"
              class="toggle-password-btn"
              onclick={() => (showPassword = !showPassword)}
            >
              {showPassword ? 'Ascunde' : 'Arată'}
            </button>
          </div>
          {#if fieldErrors.parola}
            <span class="field-error-text">{fieldErrors.parola}</span>
          {/if}
        </div>

        {#if mode === 'login'}
          <div class="auth-options-row">
            <label class="remember-label">
              <input type="checkbox" bind:checked={pastreazaConectat} />
              <span>Păstrează-mă conectat</span>
            </label>
          </div>
        {/if}

        <button type="submit" class="auth-submit-btn" disabled={isSubmitting}>
          {#if isSubmitting}
            {mode === 'login' ? 'Se conectează...' : 'Se creează contul...'}
          {:else}
            {mode === 'login' ? 'Conectare' : 'Înregistrare'}
          {/if}
        </button>
      </form>

      {#if mode === 'login'}
        <div class="auth-demo-box">
          <span class="auth-demo-title">Conturi de exemplu disponibile:</span>
          <span>Elev: <code>elev.elev00@e-uvt.ro</code> / <code>parola123</code></span>
          <span>Profesor: <code>profesor.profesor00@e-uvt.ro</code> / <code>profesor123</code></span>
          <div class="auth-demo-actions">
            <button
              type="button"
              class="auth-demo-btn"
              onclick={() => fillDemoAccount('elev.elev00@e-uvt.ro', 'parola123')}
            >
              Completează Elev
            </button>
            <button
              type="button"
              class="auth-demo-btn"
              onclick={() => fillDemoAccount('profesor.profesor00@e-uvt.ro', 'profesor123')}
            >
              Completează Profesor
            </button>
          </div>
        </div>
      {/if}

      <div class="auth-switch-footer">
        {#if mode === 'login'}
          Nu ai încă un cont?
          <button
            type="button"
            class="auth-switch-link"
            onclick={() => switchMode('register')}
          >
            Înregistrare
          </button>
        {:else}
          Ai deja un cont?
          <button
            type="button"
            class="auth-switch-link"
            onclick={() => switchMode('login')}
          >
            Conectare
          </button>
        {/if}
      </div>
    </div>
  </div>
</section>
