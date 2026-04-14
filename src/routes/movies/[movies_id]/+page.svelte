<script>
    let { data } = $props();
</script>

<div class="container">
    <a href="/movies">Back</a>
    <h1>{data.title}</h1>
    <img src={data.poster} alt="" width="250px" height="400px" />
    <div>Jahr: {data.year}</div>
    <div>Dauer: {data.length}</div>
    <div>
        Cast:
        <ul>
            {#each data.actors as actor}
                <li>{actor}</li>
            {/each}
        </ul>
    </div>
    <form method="POST" action="?/delete">
        <button class="btn btn-danger">Delete Movie</button>
    </form>
</div>
