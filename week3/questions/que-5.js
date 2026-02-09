{
  /*
  Design a custom React hook called useWindowSize
  that tracks the browser window’s width and height
  and updates these values when the window is resized.
  The hook should handle event subscription and cleanup
  correctly and avoid causing unnecessary re-renders
  in components that consume it.

  The hook should:Return the current window dimensions:
  { width, height }
  Listen to the browser’s resize eventUpdate
  values only when the window size actually
  changesClean up event listeners when the
  component using the hook unmounts

  Performance Expectations (Very Important)
  Window resize events can fire many times per second.

  Therefore, the hook should:Avoid unnecessary state
  updatesAvoid triggering re-renders when dimensions
  haven’t changed Use refs where appropriate to store
  mutable values without re-rendering.

  FYI: No external libraries can be used.
  */
}
