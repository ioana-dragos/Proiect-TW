<script>
  import { page } from '$app/state';
  import { navItems, isRouteActive } from '../scripts/navbar.js';
  import '../css/navbar.css';
</script>

<header class="navbar">
  <a href="/" class="navbar-logo">InfoLearn</a>

  <nav class="navbar-links">
    {#each navItems as item}
      <a
        href={item.path}
        class="nav-link"
        class:active={isRouteActive(page.url.pathname, item.path)}
      >
        {item.name}
      </a>
    {/each}

    <a href="/login" class="nav-link logout-btn">
      Logout
    </a>
  </nav>
</header>