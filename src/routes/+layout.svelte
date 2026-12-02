<script>
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import '../css/global.css';
  import Navbar from '../components/navbar.svelte';
  import { initAuth } from '../scripts/auth.svelte.js';

  let { children } = $props();

  onMount(() => {
    initAuth();
  });
</script>

{#if page.url.pathname !== '/login'}
  <Navbar />
{/if}

<main>
  {@render children()}
</main>