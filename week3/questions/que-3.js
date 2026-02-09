{
  /*
  1. Create a reusable custom hook called useFetch
    that fetches data from a given
     URL and returns { data, loading, error }.

  2. Implement an in-memory caching mechanism such that:
    If the same URL is requested again
    within 2 minutes, the hook should return
    cached data instead of making a new API call.

  3. If the cache has expired (older than 2 minutes),
  a fresh network request
     should be made and the cache updated.

  4. The cache should be shared across multiple components
  using the hook,
  not reset on every re-render.
  */
}
