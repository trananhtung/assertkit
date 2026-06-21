import { describe, it, expect, vi } from "vitest";
import {
  invariant,
  assert,
  assertDefined,
  assertNever,
  ensure,
  fail,
  AssertionError,
} from "../src/index.js";

describe("invariant / assert", () => {
  it("passes through truthy conditions", () => {
    expect(() => invariant(true)).not.toThrow();
    expect(() => invariant(1)).not.toThrow();
    expect(() => assert("non-empty")).not.toThrow();
  });

  it("throws AssertionError on falsy conditions", () => {
    expect(() => invariant(false)).toThrow(AssertionError);
    expect(() => invariant(0)).toThrow(AssertionError);
    expect(() => invariant(null)).toThrow(AssertionError);
    expect(() => assert("")).toThrow(AssertionError);
  });

  it("uses default messages", () => {
    expect(() => invariant(false)).toThrow("Invariant failed");
    expect(() => assert(false)).toThrow("Assertion failed");
  });

  it("uses a provided string message", () => {
    expect(() => invariant(false, "boom")).toThrow("boom");
  });

  it("narrows types after the call (compile + runtime)", () => {
    const value: string | null = "hello" as string | null;
    invariant(value);
    // If narrowing failed, TS would error on `.toUpperCase`.
    expect(value.toUpperCase()).toBe("HELLO");
  });
});

describe("lazy messages", () => {
  it("does not evaluate the message when the assertion passes", () => {
    const build = vi.fn(() => "expensive");
    invariant(true, build);
    expect(build).not.toHaveBeenCalled();
  });

  it("evaluates the message function only on failure", () => {
    const build = vi.fn(() => "computed reason");
    expect(() => invariant(false, build)).toThrow("computed reason");
    expect(build).toHaveBeenCalledTimes(1);
  });
});

describe("assertDefined / ensure", () => {
  it("throws on null/undefined and passes otherwise", () => {
    expect(() => assertDefined(null)).toThrow(AssertionError);
    expect(() => assertDefined(undefined)).toThrow("Expected value to be defined");
    expect(() => assertDefined(0)).not.toThrow(); // 0 is defined
    expect(() => assertDefined("")).not.toThrow();
  });

  it("narrows to NonNullable", () => {
    const v: number | undefined = 5 as number | undefined;
    assertDefined(v);
    expect(v + 1).toBe(6); // v is `number`
  });

  it("ensure returns the value", () => {
    expect(ensure("x")).toBe("x");
    expect(ensure(0)).toBe(0);
    expect(() => ensure(null, "missing")).toThrow("missing");
  });
});

describe("assertNever", () => {
  it("throws with the offending value in the default message", () => {
    // @ts-expect-error — deliberately passing a non-never value at runtime
    expect(() => assertNever("surprise")).toThrow("Unexpected value: surprise");
  });

  it("powers exhaustive switches", () => {
    type Shape = { kind: "a" } | { kind: "b" };
    const handle = (s: Shape): string => {
      switch (s.kind) {
        case "a":
          return "A";
        case "b":
          return "B";
        default:
          return assertNever(s);
      }
    };
    expect(handle({ kind: "a" })).toBe("A");
  });
});

describe("fail", () => {
  it("always throws", () => {
    expect(() => fail()).toThrow("Assertion failed");
    expect(() => fail("nope")).toThrow("nope");
  });
});

describe("AssertionError", () => {
  it("has the right name and is an Error", () => {
    try {
      invariant(false, "x");
    } catch (e) {
      expect(e).toBeInstanceOf(Error);
      expect((e as Error).name).toBe("AssertionError");
    }
  });
});
