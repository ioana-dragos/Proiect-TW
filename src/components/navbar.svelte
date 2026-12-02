<script>
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { navItems, isRouteActive } from '../scripts/navbar.js';
  import { authState, logout } from '../scripts/auth.svelte.js';
  import '../css/navbar.css';

  let visibleNavItems = $derived(
    navItems.filter((item) => !item.role || authState.user?.rol === item.role)
  );

  async function handleLogout() {
    await logout();
    await goto('/login');
  }
</script>

<header class="navbar">
  <a href="/" class="navbar-logo">InfoLearn</a>

  <nav class="navbar-links">
    {#each visibleNavItems as item}
      <a
        href={item.path}
        class="nav-link"
        class:active={isRouteActive(page.url.pathname, item.path)}
      >
        {item.name}
      </a>
    {/each}

    {#if authState.isAuthenticated && authState.user}
      <span class="nav-user-pill" title={authState.user.email}>
        {authState.user.nume} · {authState.user.rol === 'PROFESOR' ? 'Profesor' : 'Elev'}
      </span>
    {/if}

    <button type="button" class="nav-link logout-btn" onclick={handleLogout}>
      Deconectare
    </button>
  </nav>
</header>