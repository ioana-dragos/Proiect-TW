<script>
  import { page } from '$app/state';
  import '../css/global.css';
  import Navbar from '../components/navbar.svelte';

  let { children } = $props();
</script>

{#if page.url.pathname !== '/login'}
  <Navbar />
{/if}

<main>
  {@render children()}
</main>