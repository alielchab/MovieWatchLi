<script>
	import favicon from '$lib/assets/favicon.svg';
	import './styles/style.css'

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav class="navbar navbar-expand-lg navbar-dark bg-dark moviePara">
  <a class="navbar-brand" href="/">ScreenStack</a>
    <ul class="navbar-nav">
      <li class="nav-item">
        <a class="nav-link" href="/movies">Movies</a>
      </li>
    </ul>
  
</nav>




{@render children()}
