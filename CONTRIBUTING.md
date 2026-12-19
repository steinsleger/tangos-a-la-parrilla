# Cómo colaborar / Contributing

[Español](#español) · [English](#english)

## Español

Para reportar errores o sugerir mejoras no hace falta programar: use el [formulario de GitHub](https://github.com/steinsleger/tangos-a-la-parrilla/issues/new?template=feedback.yml) o escriba a [asteins@gmail.com](mailto:asteins@gmail.com).

Para colaborar con código:

1. Siga los pasos de [Uso local](README.md#uso-local).
2. Active el hook de pre-commit con `git config core.hooksPath .githooks`. Corre los tests antes de cada commit y lo detiene si alguno falla.
3. Haga cambios pequeños y enfocados. Si es algo grande, abra primero un issue para conversarlo.
4. Ejecute `pnpm test` y `pnpm build` antes de abrir el pull request.
5. Agregue los cambios visibles para los usuarios a [CHANGELOG.md](CHANGELOG.md) y, en castellano, a [`src/releases.ts`](src/releases.ts), que alimenta la página de novedades.

La rama `main` está protegida: todo cambio entra por pull request y necesita la aprobación de Adrián Steinsleger. Las convenciones del proyecto están en [AGENTS.md](AGENTS.md). Al contribuir, usted acepta que su aporte se publique bajo la misma [licencia](LICENSE) del proyecto.

### CodeGraph (opcional)

Si usted programa con un agente como Claude Code, Codex u opencode, [CodeGraph](https://github.com/colbymchenry/codegraph) le da un índice del código para consultar por MCP. Nada del proyecto depende de él.

```sh
npm install -g @colbymchenry/codegraph
codegraph telemetry off
codegraph install
codegraph init
```

`codegraph telemetry off` desactiva las estadísticas de uso anónimas, que vienen activadas. `codegraph install` pregunta en qué agentes registrar el servidor MCP y también agrega instrucciones a sus archivos de configuración. Para registrar solo el servidor, `codegraph install --print-config claude` muestra la configuración sin escribir nada, y lo mismo vale para `codex` y `opencode`. `codegraph init` crea el índice en `.codegraph/`, que queda en su máquina. El hook de pre-commit lo actualiza.

## English

You don't need to code to report a bug or suggest an improvement: use the [GitHub form](https://github.com/steinsleger/tangos-a-la-parrilla/issues/new?template=feedback.yml) or write to [asteins@gmail.com](mailto:asteins@gmail.com).

To contribute code:

1. Follow the steps in [Running it locally](README.md#running-it-locally).
2. Enable the pre-commit hook with `git config core.hooksPath .githooks`. It runs the tests before each commit and stops it if any fails.
3. Keep changes small and focused. For anything large, open an issue first to discuss it.
4. Run `pnpm test` and `pnpm build` before opening a pull request.
5. Add user-facing changes to [CHANGELOG.md](CHANGELOG.md) and, in Spanish, to [`src/releases.ts`](src/releases.ts), which feeds the release notes page.

The `main` branch is protected: every change goes through a pull request and needs Adrián Steinsleger's approval. The project's conventions are in [AGENTS.md](AGENTS.md). By contributing, you agree that your work is published under the project's [license](LICENSE).

### CodeGraph (optional)

If you code with an agent such as Claude Code, Codex or opencode, [CodeGraph](https://github.com/colbymchenry/codegraph) gives it an index of the code to query over MCP. Nothing in the project depends on it.

```sh
npm install -g @colbymchenry/codegraph
codegraph telemetry off
codegraph install
codegraph init
```

`codegraph telemetry off` turns off anonymous usage statistics, which are on by default. `codegraph install` asks which agents to register the MCP server in and also adds instructions to their configuration files. To register only the server, `codegraph install --print-config claude` shows the configuration without writing anything, and the same goes for `codex` and `opencode`. `codegraph init` creates the index in `.codegraph/`, which stays on your machine. The pre-commit hook keeps it up to date.
