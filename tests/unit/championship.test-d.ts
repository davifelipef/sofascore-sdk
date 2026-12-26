import { describe, it, expectTypeOf } from "vitest";
import type { Category, Country } from "../../src/index.js";

describe("Championship category types", () => {
  it("should expose an optional typed country", () => {
    expectTypeOf<Category["country"]>().toEqualTypeOf<Country | undefined>();
  });

  it("should expose typed country properties", () => {
    expectTypeOf<NonNullable<Category["country"]>["alpha2"]>().toEqualTypeOf<
      string | undefined
    >();

    expectTypeOf<NonNullable<Category["country"]>["name"]>().toEqualTypeOf<
      string | undefined
    >();
  });
});
