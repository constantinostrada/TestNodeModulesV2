import { UniqueId } from "../value-objects/UniqueId";
import { ValidationException } from "../exceptions/ValidationException";

describe("UniqueId value object", () => {
  it("creates a UniqueId from a non-empty string", () => {
    const id = new UniqueId("abc-123");
    expect(id.value).toBe("abc-123");
  });

  it("trims surrounding whitespace", () => {
    const id = new UniqueId("  abc-123  ");
    expect(id.value).toBe("abc-123");
  });

  it("throws ValidationException for an empty string", () => {
    expect(() => new UniqueId("")).toThrow(ValidationException);
  });

  it("throws ValidationException for a whitespace-only string", () => {
    expect(() => new UniqueId("   ")).toThrow(ValidationException);
  });

  it("implements structural equality", () => {
    const a = new UniqueId("id-1");
    const b = new UniqueId("id-1");
    const c = new UniqueId("id-2");

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
  });
});
