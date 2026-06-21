/** Message passed to an assertion — a string, or a function producing one lazily. */
export type Message = string | (() => string);

/** Error thrown by every failed assertion in this package. */
export class AssertionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AssertionError";
  }
}

function resolve(message: Message | undefined, fallback: string): string {
  if (message === undefined) return fallback;
  return typeof message === "function" ? message() : message;
}

/**
 * Throw if `condition` is falsy. The `asserts condition` signature lets
 * TypeScript **narrow** the type after the call.
 *
 * ```ts
 * function f(x: string | null) {
 *   invariant(x, "x is required");
 *   x.toUpperCase(); // x is now `string`
 * }
 * ```
 *
 * The `message` may be a function — useful when building it is expensive, since
 * it only runs on failure.
 */
export function invariant(condition: unknown, message?: Message): asserts condition {
  if (!condition) throw new AssertionError(resolve(message, "Invariant failed"));
}

/** Alias of {@link invariant} for those who prefer `assert(...)`. */
export function assert(condition: unknown, message?: Message): asserts condition {
  if (!condition) throw new AssertionError(resolve(message, "Assertion failed"));
}

/**
 * Throw if `value` is `null` or `undefined`; narrows to `NonNullable<T>`.
 *
 * ```ts
 * assertDefined(user, "user not loaded");
 * user.name; // user is NonNullable
 * ```
 */
export function assertDefined<T>(
  value: T,
  message?: Message,
): asserts value is NonNullable<T> {
  if (value === null || value === undefined) {
    throw new AssertionError(resolve(message, "Expected value to be defined"));
  }
}

/**
 * Exhaustiveness guard. Put it in the `default` branch of a `switch` over a
 * union; TypeScript errors at compile time if a case is unhandled, and it throws
 * at runtime if an unexpected value slips through.
 *
 * ```ts
 * switch (shape.kind) {
 *   case "circle": return area(shape);
 *   case "square": return area(shape);
 *   default: return assertNever(shape);
 * }
 * ```
 */
export function assertNever(value: never, message?: Message): never {
  throw new AssertionError(resolve(message, `Unexpected value: ${String(value)}`));
}

/**
 * Assert `value` is defined and **return** it — handy inline.
 *
 * ```ts
 * const el = ensure(document.querySelector(".app"), "missing root");
 * ```
 */
export function ensure<T>(value: T, message?: Message): NonNullable<T> {
  assertDefined(value, message);
  return value;
}

/** Always throw — for unreachable code or "not implemented" guards. */
export function fail(message?: Message): never {
  throw new AssertionError(resolve(message, "Assertion failed"));
}
