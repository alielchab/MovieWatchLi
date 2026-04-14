<script>
    import Movie from "$lib/components/Movie.svelte";
    let {data} = $props();
    
</script>


<div class="container">
<p>Daten und Bilder generiert mit ChatGPT</p>
<a href="/movies/create" class="btn btn-primary">Add New Movie</a>
<div class="row">
    {#each data.movies as movie}
        <div class="col-md-3 margin">
            <Movie {movie}></Movie>
        </div>
    {/each}
</div>
</div>

