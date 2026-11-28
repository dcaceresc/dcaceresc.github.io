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
S3. Original user selection: "En los tres repositorios" and "Todo el historial de los tres repositorios". After the safety-policy block, the user selected "Publicar solo los AGENTS.md": publish conventions forward-only, preserve existing public history, and retain rewritten histories privately without publishing them.

## Tasks
- T1 [S2,S3] done — parent: capture original local/remote refs and recoverable bundles, preserve dirty/untracked files, export per-commit evidence. Risk: item 1 (history replacement). Commit: maintenance evidence only.
- T2 [S1] done — parent: created/appended exact AGENTS sections; preserved existing instructions. Commits before message rewrite: portfolio 6a29615, SPPB ee09c28, BuscaTuHobby 9f1dce8. Native assess: medium, reviewDue=false (under_budget) for each.
- T3 [S2,S3] done — parallel bounded writers: prepare exhaustive Spanish Conventional Commit message maps for portfolio, SPPB and BuscaTuHobby using original messages/diffs, preserving valid messages where possible. No history mutations by workers. Commit: private/transient maps, not published source artifacts.
- T4 [S1,S2,S3] done — parent: rewrite isolated mirrors, verify every mapped commit/tree/identity/date/parent/ref and meaningful format; independent verify. Risk: item 1 (history rewrite). Commit: rewritten historical IDs recorded in private maps.
- T5 [S1,S2,S3] dropped — user explicitly replaced historical publication with forward-only AGENTS publication after the safety block. Do not retry forced history replacement; retain verified private mirrors.
- T6 [S1,S3] done — parent: published only AGENTS.md with normal forward-only pushes; exact live GitHub files, single-parent ancestry, AGENTS-only diffs, unchanged other refs and unrelated local bytes verified. Published commits: portfolio docs/convenciones-commits 68184455e622fcb8ca8241a981a69367ec3f13fb; SPPB master ee09c28756df8b534e925149c082ffe8bd4a2de9; Busca master 9f1dce8391ac77efbd2f571aeeb2b2514f86fb2b.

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
L13. T6 complete: source-only documentation branch docs/convenciones-commits was created from original portfolio origin/main in registered same-clone worktree /tmp/agents-forward-only.ZIrXVj. Its diff is exactly AGENTS.md (75 requested lines); native assess medium/reviewDue=false under_budget. All three normal pushes succeeded. Live GitHub API and ls-remote checks passed: exact requested content; one new child of each baseline; exactly AGENTS.md in published file lists; all other public refs, local-only branches/stash and preserved user files unchanged. Portfolio main/develop were not rewritten or merged, and prior portfolio feature changes/tracker were not published. Application builds/tests are inapplicable because no application source changed; exact-content, ancestry and ref checks passed. No PR or merge performed. Risk of forward-only instruction addition: none; earlier high-risk history publication was explicitly dropped, not delivered. Private mirrors retain all179 corrected historical messages and original recovery bundles. Forward publication evidence: .git/spanish-commit-conventions-backup/forward-publication.json.
L12. User selected "Publicar solo los AGENTS.md". The offered effect was: "Publicar las convenciones mediante commits normales, sin cambiar los commits históricos. Conservar las versiones corregidas en los respaldos privados." This supersedes the old forced-publication requirement. T5 is dropped, not completed. Publish only AGENTS changes, not prior unpushed portfolio content/tracking: use a new documentation-only branch from unchanged public main. No history rewrite, reset, recovery, deletion or force push is authorized by this choice.
L11. T5 blocked before any publication or local ref synchronization. Fresh live repo-ID/ref/file checks passed, then the first explicit atomic git push with per-ref force-with-lease was rejected by the harness: "Gentle AI safety policy blocked a destructive shell command. Ask the user for an explicit safer plan." Do not retry via shell indirection, scripts, another tool or worker; do not infer that prior user approval removes this policy boundary. Existing GitHub histories and original local refs remain unchanged. The 179 verified rewritten commits and all recovery evidence remain in private mirrors. Ask for a plan that does not overwrite existing remote history; forward-only AGENTS publication or separately named new repositories are alternatives, not automatic authorization.
L10. T4 passed: parent audit and independent verifier checked all179 mapped commits, raw headers, trees, names/emails/dates, ordered parents, all messages semantically, exact instructions, branches/stash, preserved local work and nine bundles. No severe blockers. Two verifier expectation errors were corrected without changing candidates: exported inputs normalize trailing newlines in eight originals, and filter-repo creates a redundant upgrade-to-NET10 head alias; raw-object verification and publication allowlist still pass. Final plan is exactly six destinations, with explicit baseline leases: portfolio main/develop/active feature, SPPB master, Busca master/upgrade-to-NET10. Local-only branches and stash are not published. This is independent proof, not native review approval.
L9. T3 passed: three disjoint writers completed 27+14+138=179 message mappings. Each map has exact original SHA coverage, all structural checks pass, and the three already-conforming new documentation messages remain verbatim. Writers reviewed every message for Spanish/factual specificity, preserved historical failure/limitation statements and clarified vague originals from diffs. Parent repeated schema/checker validation and moved task-created maps into private .git backup paths; no generated map is staged or published. Native assess of transient maps was unassessable because unrelated untracked files require explicit declaration; no native verdict or reviewDue result was produced. Agent escalation item 1 requires independent T4 verification in addition to parent checks.
L8. T2 passed: exact 75-line requested section created in portfolio and SPPB and appended once to BuscaTuHobby with its original 194 lines preserved byte-for-byte. New documentation commits use compliant Spanish infinitive titles/bodies. Baseline RED found all 176 pre-existing messages failed at least one structural convention and none of the three instruction files contained the exact section. Prepared mirrors now contain 27+14+138=179 commits, including the three new documentation commits. No application code changed; exact-content/preservation checks replace an inapplicable application RED for AGENTS-only edits.
L7. T1 passed: all three local/remote bundles verified, fsck passed, remote refs match fresh snapshots, and all unrelated dirty/untracked files have private byte-for-byte copies and SHA-256 entries in .git/spanish-commit-conventions-backup/manifest.json. GitHub repository IDs captured; no refs changed.
L6. Forecast: three isolated message-map work units for 176 historical messages plus new documentation commits; generated translation maps stay private, not committed. Repository content changes are limited to the requested AGENTS.md sections and this tracking document. Delivery strategy ask-on-risk; each repository is its own history-replacement unit, not one source-code megadiff.
