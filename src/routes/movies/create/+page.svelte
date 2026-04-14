<script>
  let { form } = $props();
</script>


<div class="container">
  <a href="/movies">Back</a>
  <h1>Add a Movie</h1>
  <form method="POST" action="?/create">
    <div class="mb-3">
        <label for="" class="form-label">Name</label>
        <input name="title" type="text" class="form-control" placeholder="Name" />
      </div>
      <div class="mb-3">
        <label for="" class="form-label">Year</label>
        <input name="year" type="text" class="form-control" placeholder="Year" />
      </div>
      <div class="mb-3">
        <label for="" class="form-label">Length</label>
        <input name="length" type="text" class="form-control" placeholder="Length" />
      </div>
      <button type="submit" class="btn btn-primary">Add a Movie</button>
  </form>
</div>


{#if form?.success}
  <p>Movie created</p>
{/if}