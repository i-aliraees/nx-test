# nx-test

A small Nx workspace for testing.

- `apps/hello-world`: a React app built with Vite
- `packages/ui`: a React UI library with a `Button`

```sh
pnpm install
pnpm nx dev @org/hello-world
pnpm nx run-many -t lint typecheck test build
```
