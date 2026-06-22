# assertkit

[![All Contributors](https://img.shields.io/badge/all_contributors-1-orange.svg?style=flat-square)](#contributors-)

> Tiny, type-safe **assertions** — `invariant` / `assert` with TypeScript **narrowing**, `assertDefined`, `assertNever` exhaustiveness, `ensure`, and lazy messages. **Zero dependencies**.

[![CI](https://github.com/trananhtung/assertkit/actions/workflows/ci.yml/badge.svg)](https://github.com/trananhtung/assertkit/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@billdaddy/assertkit.svg)](https://www.npmjs.com/package/@billdaddy/assertkit)
[![bundle size](https://img.shields.io/bundlephobia/minzip/@billdaddy/assertkit)](https://bundlephobia.com/package/@billdaddy/assertkit)
[![types](https://img.shields.io/npm/types/@billdaddy/assertkit.svg)](https://www.npmjs.com/package/@billdaddy/assertkit)
[![license](https://img.shields.io/npm/l/@billdaddy/assertkit.svg)](./LICENSE)

`tiny-invariant` throws when a condition is false — but TypeScript still thinks
your value could be `null` on the next line. `assertkit` uses real **assertion
signatures** (`asserts condition`), so a passing assertion actually **narrows the
type**. Same tiny footprint, plus `assertDefined`, exhaustiveness checks, and
lazy messages. **Zero dependencies**.

```ts
import { invariant } from "@billdaddy/assertkit";

function greet(name: string | null) {
  invariant(name, "name is required");
  return name.toUpperCase(); // ✅ `name` is `string` here
}
```

## Why assertkit?

- **It narrows.** `invariant` / `assert` / `assertDefined` carry `asserts`
  signatures, so the compiler refines the type after the call — no `!` or casts.
- **Exhaustiveness for free.** `assertNever` makes a `switch` fail to compile when
  you add a union member and forget to handle it.
- **Lazy messages.** Pass a `() => string`; it only runs when the assertion fails,
  so expensive diagnostics cost nothing on the happy path.
- **`ensure` for inline use.** Assert-and-return in a single expression.
- **One typed error.** Everything throws `AssertionError`.
- **Zero dependencies**, ESM + CJS + types, ~0.3 kB.

## Install

```bash
npm install @billdaddy/assertkit
# or: pnpm add @billdaddy/assertkit  /  yarn add @billdaddy/assertkit  /  bun add @billdaddy/assertkit
```

## API

### `invariant(condition, message?)` / `assert(condition, message?)`

Throw `AssertionError` when `condition` is falsy; narrow it to truthy otherwise.

```ts
invariant(user, "user not loaded");
invariant(items.length > 0, () => `expected items, got ${items.length}`);
```

### `assertDefined(value, message?)`

Throw when `value` is `null`/`undefined`; narrow to `NonNullable<T>`. (`0`, `""`,
`false` pass — they're defined.)

```ts
assertDefined(config.apiKey, "API key missing");
config.apiKey.slice(0, 4); // string, not string | undefined
```

### `ensure(value, message?)`

Like `assertDefined`, but returns the value for inline use.

```ts
const root = ensure(document.querySelector("#app"), "missing #app");
```

### `assertNever(value, message?)`

Exhaustiveness guard for unions.

```ts
type Shape = { kind: "circle" } | { kind: "square" };

function area(s: Shape) {
  switch (s.kind) {
    case "circle": return /* … */ 0;
    case "square": return /* … */ 0;
    default: return assertNever(s); // compile error if a case is missing
  }
}
```

### `fail(message?)`

Always throws — for unreachable branches or "not implemented" guards.

```ts
if (mode === "legacy") fail("legacy mode removed");
```

## Contributors ✨

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind are welcome — code, docs, bug reports, ideas, reviews! See the [emoji key](https://allcontributors.org/docs/en/emoji-key) for how each contribution is recognized, and open a PR or issue to get involved.

Thanks goes to these wonderful people:

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/trananhtung"><img src="https://avatars.githubusercontent.com/u/30992229?v=4?s=100" width="100px;" alt="Tung Tran"/><br /><sub><b>Tung Tran</b></sub></a><br /><a href="https://github.com/trananhtung/assertkit/commits?author=trananhtung" title="Code">💻</a> <a href="#maintenance-trananhtung" title="Maintenance">🚧</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

## License

[MIT](./LICENSE) © Tung Tran
