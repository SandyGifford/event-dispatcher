# event-dispatcher

An npm workspace for a value-based event dispatcher and its utilities.

| Package                                      | Purpose                                   | Workspace dependencies allowed |
| -------------------------------------------- | ----------------------------------------- | ------------------------------ |
| `@sandy-likes-code/event-dispatcher.common`  | Shared types, errors, and binding utility | None                           |
| `@sandy-likes-code/event-dispatcher`         | Stateful event dispatcher                 | Common                         |
| `@sandy-likes-code/event-dispatcher.family`  | Keyed dispatcher families                 | Common, core                   |
| `@sandy-likes-code/event-dispatcher.react`   | React subscription hook                   | Common, core                   |
| `@sandy-likes-code/event-dispatcher.reducer` | Derived dispatchers                       | Common, core                   |
| `@sandy-likes-code/event-dispatcher.gamepad` | Browser gamepad input dispatchers         | Common, core, family, reducer  |

The React package has a React 19 peer dependency.

## Development

- `npm install` installs workspace dependencies.
- `npm run build` builds packages in dependency order.
- `npm test` builds and runs the tests.
- `npm run typecheck` builds and checks the workspace sources and tests.
- `npm run lint` checks lint rules; `npm run lint:fix` applies fixes.
- `npm run format` formats files; `npm run format:check` checks formatting.

Package entry points resolve to built files, so run the build before importing them.
