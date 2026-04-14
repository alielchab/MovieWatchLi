<script>
    let { movie } = $props();
</script>

<a class="link" href={"movies/" + movie._id}>
    <img src={movie.poster} alt="" width="250px" height="400px" />
    <div class="movie">
        <div class="moviePara"><b>{movie.title}</b></div>
        <div class="moviePara">Jahr: {movie.year}</div>
        <div class="moviePara">Dauer: {movie.length}</div>

        {#if movie.watchlist === false}
            <button class="btn btn-primary">Add to Watchlist</button>
        {:else}
            <button class="btn btn-danger">Remove from Watchlist</button>
        {/if}
    </div>
</a>


        <!-- {#if movie.watchlist === false}
            <button class="btn btn-primary">Add to Watchlist</button>
        {:else}
            <button class="btn btn-danger">Remove from Watchlist</button>
        {/if}
    </div>
</a> -->
