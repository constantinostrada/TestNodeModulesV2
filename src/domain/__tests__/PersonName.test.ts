import { PersonName } from "../value-objects/PersonName";
import { ValidationException } from "../exceptions/ValidationException";

describe("PersonName value object", () => {
  it("creates a valid PersonName and composes a full name", () => {
    const name = new PersonName("Alice", "Smith");
    expect(name.firstName).toBe("Alice");
    expect(name.lastName).toBe("Smith");
    expect(name.fullName).toBe("Alice Smith");
  });

  it("trims surrounding whitespace from parts", () => {
    const name = new PersonName("  Bob  ", "  Jones  ");
    expect(name.firstName).toBe("Bob");
    expect(name.lastName).toBe("Jones");
  });

  it("throws ValidationException for an empty first name", () => {
    expect(() => new PersonName("", "Doe")).toThrow(ValidationException);
  });

  it("throws ValidationException for an empty last name", () => {
    expect(() => new PersonName("Jane", "")).toThrow(ValidationException);
  });

  it("implements structural equality", () => {
    const a = new PersonName("John", "Doe");
    const b = new PersonName("John", "Doe");
    const c = new PersonName("Jane", "Doe");

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
  });
});
