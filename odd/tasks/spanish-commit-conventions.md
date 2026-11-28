# Spanish Conventional Commits across three repositories
Apply the exact requested conventions to AGENTS.md and normalize all reachable commit messages in dcaceresc.github.io, SPPB-Exam and BuscaTuHobby.
Preserve source trees, authors/committers, dates, parent order, refs and unrelated local work; keep recovery backups private.

## Specs
S1. User-provided AGENTS.md section, verbatim:

## Convenciones de commits

Todos los commits deben seguir la especificación [Conventional Commits](https://www.conventionalcommits.org/).

### Reglas obligatorias

- Escribir el título y la descripción del commit en español.
- Mantener los tipos de Conventional Commits en inglés.
- Utilizar verbos en infinitivo: agregar, corregir, actualizar, eliminar, refactorizar, etc.
- Mantener el título conciso, descriptivo y sin punto final.
- Incluir obligatoriamente un cuerpo descriptivo separado del título por una línea en blanco.
- Explicar qué se modificó y por qué se realizó el cambio.
- Evitar descripciones genéricas o ambiguas.
- Mantener cada commit enfocado en un único propósito.
- Utilizar un alcance (`scope`) cuando corresponda.

### Formato

```text
<tipo>(<alcance>): <título en español>

<descripción detallada en español>
```

### Tipos permitidos

- `feat`: nueva funcionalidad.
- `fix`: corrección de errores.
- `refactor`: reestructuración de código sin modificar su comportamiento.
- `docs`: cambios en la documentación.
- `style`: cambios de formato sin afectar la lógica.
- `test`: incorporación o modificación de pruebas.
- `perf`: mejoras de rendimiento.
- `build`: cambios en dependencias o compilación.
- `ci`: cambios en integración y despliegue continuo.
- `chore`: tareas de mantenimiento.
- `revert`: reversión de cambios anteriores.

### Ejemplos

```text
feat(auth): agregar autenticación mediante Keycloak

Implementar la validación de tokens y la verificación de roles
y permisos para restringir el acceso a los endpoints protegidos.
```

```text
fix(api): corregir la validación de solicitudes

Ajustar la validación de los campos obligatorios para evitar
errores al procesar solicitudes incompletas.
```

```text
refactor(database): simplificar las consultas de usuarios

Eliminar consultas redundantes y centralizar la lógica de acceso
a datos para mejorar la mantenibilidad.
```

### Cambios incompatibles

Cuando un cambio rompa la compatibilidad existente, utilizar `!` en el encabezado e incluir el pie `BREAKING CHANGE:` con una explicación en español.

```text
feat(api)!: modificar el contrato de usuarios

Actualizar la estructura de respuesta para unificar el formato
de los endpoints de usuarios.

BREAKING CHANGE: se modifica la estructura de respuesta del endpoint.
```

No generar commits que incumplan estas convenciones.

S2. "y repares todos los commits con la nueva numenclatura"
S3. User selected AGENTS.md scope: "En los tres repositorios"; message-rewrite scope: "Todo el historial de los tres repositorios". The displayed choice explicitly included rewriting all three histories and updating their remotes using forced pushes.

## Tasks
- T1 [S2,S3] done — parent: capture original local/remote refs and recoverable bundles, preserve dirty/untracked files, export per-commit evidence. Risk: item 1 (history replacement). Commit: maintenance evidence only.
- T2 [S1] in_progress — parent: create portfolio/SPPB AGENTS.md and append the exact section to existing BuscaTuHobby AGENTS.md; commit only scoped instruction/tracking changes with Spanish infinitive titles and descriptive bodies. Commit: pending.
- T3 [S2,S3] pending — parallel bounded writers: prepare exhaustive Spanish Conventional Commit message maps for portfolio, SPPB and BuscaTuHobby using original messages/diffs, preserving valid messages where possible. No history mutations by workers. Commit: private/transient maps, not published source artifacts.
- T4 [S1,S2,S3] pending — parent: rewrite isolated mirrors, verify every mapped commit/tree/identity/date/parent/ref and meaningful format; independent verify. Risk: item 1 (history rewrite). Commit: rewritten historical IDs recorded in private maps.
- T5 [S1,S2,S3] pending — parent: publish verified rewritten refs with explicit per-ref force-with-lease and synchronize all local branches without losing local work; verify live remote clones and canonical instructions. Risk: item 5 (delivery). Commit: published rewritten tips to record.

## Log
L1. User request, verbatim:

quiero que agregues esto al agents.md ## Convenciones de commits

Todos los commits deben seguir la especificación [Conventional Commits](https://www.conventionalcommits.org/).

### Reglas obligatorias

- Escribir el título y la descripción del commit en español.
- Mantener los tipos de Conventional Commits en inglés.
- Utilizar verbos en infinitivo: agregar, corregir, actualizar, eliminar, refactorizar, etc.
- Mantener el título conciso, descriptivo y sin punto final.
- Incluir obligatoriamente un cuerpo descriptivo separado del título por una línea en blanco.
- Explicar qué se modificó y por qué se realizó el cambio.
- Evitar descripciones genéricas o ambiguas.
- Mantener cada commit enfocado en un único propósito.
- Utilizar un alcance (`scope`) cuando corresponda.

### Formato

```text
<tipo>(<alcance>): <título en español>

<descripción detallada en español>
```

### Tipos permitidos

- `feat`: nueva funcionalidad.
- `fix`: corrección de errores.
- `refactor`: reestructuración de código sin modificar su comportamiento.
- `docs`: cambios en la documentación.
- `style`: cambios de formato sin afectar la lógica.
- `test`: incorporación o modificación de pruebas.
- `perf`: mejoras de rendimiento.
- `build`: cambios en dependencias o compilación.
- `ci`: cambios en integración y despliegue continuo.
- `chore`: tareas de mantenimiento.
- `revert`: reversión de cambios anteriores.

### Ejemplos

```text
feat(auth): agregar autenticación mediante Keycloak

Implementar la validación de tokens y la verificación de roles
y permisos para restringir el acceso a los endpoints protegidos.
```

```text
fix(api): corregir la validación de solicitudes

Ajustar la validación de los campos obligatorios para evitar
errores al procesar solicitudes incompletas.
```

```text
refactor(database): simplificar las consultas de usuarios

Eliminar consultas redundantes y centralizar la lógica de acceso
a datos para mejorar la mantenibilidad.
```

### Cambios incompatibles

Cuando un cambio rompa la compatibilidad existente, utilizar `!` en el encabezado e incluir el pie `BREAKING CHANGE:` con una explicación en español.

```text
feat(api)!: modificar el contrato de usuarios

Actualizar la estructura de respuesta para unificar el formato
de los endpoints de usuarios.

BREAKING CHANGE: se modifica la estructura de respuesta del endpoint.
```

No generar commits que incumplan estas convenciones. y repares todos los commits con la nueva numenclatura

L2. Clarification answers: "En los tres repositorios" and "Todo el historial de los tres repositorios". User was informed of hash changes, remote rewrites and forced pushes. Use force-with-lease, not an unconditional overwrite.
L3. Baseline: portfolio 26 reachable commits, SPPB 13, BuscaTuHobby 137 (176 total). Portfolio has local branches main/develop/feat/personal-authorship-portfolio, public main/develop. SPPB public/local master. BuscaTuHobby public master/upgrade-to-NET10 and five additional local-only branches. Preserve all branches and only explicitly publish the portfolio active work branch in addition to existing public refs so its requested AGENTS.md/content changes are accessible; do not merge into main or change the deployment branch.
L4. Existing uncommitted work to preserve: portfolio tests/portfolio.test.mjs page-count adjustment and untracked blog Markdown/image; BuscaTuHobby untracked mise.toml. Existing BuscaTuHobby AGENTS.md is 194 lines; append only and preserve its bytes. No AGENTS.md currently exists in portfolio or SPPB.
L5. Earlier author-normalization backups under .git/personal-authorship-backup remain immutable recovery evidence. New operation deliberately supersedes the earlier message-preservation rule but not its historical evidence. New backup namespace: .git/spanish-commit-conventions-backup. No memory tools are active, so an Engram mirror is unavailable.
L7. T1 passed: all three local/remote bundles verified, fsck passed, remote refs match fresh snapshots, and all unrelated dirty/untracked files have private byte-for-byte copies and SHA-256 entries in .git/spanish-commit-conventions-backup/manifest.json. GitHub repository IDs captured; no refs changed.
L6. Forecast: three isolated message-map work units for 176 historical messages plus new documentation commits; generated translation maps stay private, not committed. Repository content changes are limited to the requested AGENTS.md sections and this tracking document. Delivery strategy ask-on-risk; each repository is its own history-replacement unit, not one source-code megadiff.
