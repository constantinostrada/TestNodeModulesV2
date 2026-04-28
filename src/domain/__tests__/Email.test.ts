import { Email } from "../value-objects/Email";
import { ValidationException } from "../exceptions/ValidationException";

describe("Email value object", () => {
  it("creates a valid email and normalises to lowercase", () => {
    const email = new Email("User@Example.COM");
    expect(email.value).toBe("user@example.com");
  });

  it("throws ValidationException for an empty string", () => {
    expect(() => new Email("")).toThrow(ValidationException);
  });

  it("throws ValidationException for a whitespace-only string", () => {
    expect(() => new Email("   ")).toThrow(ValidationException);
  });

  it("throws ValidationException for a string missing @", () => {
    expect(() => new Email("notanemail.com")).toThrow(ValidationException);
  });

  it("throws ValidationException for a string missing domain", () => {
    expect(() => new Email("user@")).toThrow(ValidationException);
  });

  it("implements structural equality", () => {
    const a = new Email("alice@example.com");
    const b = new Email("alice@example.com");
    const c = new Email("bob@example.com");

    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
  });

  it("toString returns the normalised value", () => {
    const email = new Email("Test@Test.IO");
    expect(email.toString()).toBe("test@test.io");
  });
});
