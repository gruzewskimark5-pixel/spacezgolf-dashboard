1. **Optimize EventBus**: Replace the `O(N)` array `.filter()` in `src/lib/EventBus.ts` with a `Set` based approach (`Map<string, Set<EventHandler>>`) to achieve `O(1)` removal performance (`off`). This addresses `O(N)` penalty when numerous listeners attach/detach.
2. **Add Tests**: Run tests and linting to ensure no regressions.
3. **Pre-commit**: Complete pre-commit steps to ensure proper testing, verification, review, and reflection are done.
