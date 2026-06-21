# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-06-22

### Added

- `invariant` / `assert` — throw `AssertionError` on a falsy condition with an
  `asserts condition` signature that narrows the type.
- `assertDefined` — narrow to `NonNullable<T>` (rejects only `null`/`undefined`).
- `assertNever` — exhaustiveness guard for unions (compile-time + runtime).
- `ensure` — assert defined and return the value for inline use.
- `fail` — always throw, for unreachable code.
- Lazy messages: pass `() => string` to defer building until failure.
- `AssertionError` error class.
- ESM + CJS builds, types, and CI across Node 18 / 20 / 22.
