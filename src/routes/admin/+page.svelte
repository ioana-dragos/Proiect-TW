<script>
  import { goto } from '$app/navigation';
  import { authState } from '../../scripts/auth.svelte.js';

  $effect(() => {
    if (authState.initialized && !authState.isAuthenticated) {
      goto('/login');
    }
  });
</script>

<svelte:head>
  <title>InfoLearn | Administrare</title>
</svelte:head>

<div class="admin-guard-container">
  {#if !authState.initialized}
    <p class="admin-loading">Se verifică permisiunile...</p>
  {:else if authState.user?.rol !== 'PROFESOR'}
    <div class="admin-restricted-card" role="alert">
      <span class="admin-badge">ACCES RESTRICȚIONAT</span>
      <h1>Doar pentru conturile de Profesor</h1>
      <p>
        Pagina de administrare poate fi accesată exclusiv de utilizatorii autentificați cu rolul de <strong>Profesor</strong>.
      </p>
      <a href="/" class="admin-back-btn">Înapoi la pagina principală</a>
    </div>
  {:else}
    <div class="admin-ready-card">
      <span class="admin-badge">ADMINISTRARE PLATFORMĂ</span>
      <h1>Panou de administrare</h1>
      <p>
        Ești autentificat cu rolul de <strong>Profesor</strong> ({authState.user.nume} · {authState.user.email}).
      </p>
    </div>
  {/if}
</div>

<style>
  .admin-guard-container {
    max-width: 960px;
    margin: 0 auto;
    padding: 48px 24px;
  }

  .admin-loading {
    color: #6b7280;
    font-size: 14px;
  }

  .admin-restricted-card,
  .admin-ready-card {
    background-color: #f8f7fc;
    border: 1px solid #ede9fe;
    border-radius: 18px;
    padding: 32px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .admin-badge {
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #6d28d9;
    background: #ede9fe;
    padding: 6px 12px;
    border-radius: 999px;
  }

  h1 {
    font-size: 28px;
    font-weight: 700;
    color: #2e294e;
  }

  p {
    font-size: 15px;
    color: #4b5563;
    line-height: 1.6;
  }

  .admin-back-btn {
    margin-top: 8px;
    display: inline-block;
    padding: 10px 18px;
    border-radius: 10px;
    background-color: #6d28d9;
    color: #ffffff;
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
  }

  .admin-back-btn:hover {
    background-color: #5b21b6;
  }
</style>
