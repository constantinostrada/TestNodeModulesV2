import { ValidationException } from "../exceptions/ValidationException";

/**
 * Value Object: Email
 *
 * Ensures an email address is syntactically valid and normalised to lowercase.
 * Equality is determined by value, not reference.
 */
export class Email {
  private static readonly PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  private readonly _value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationException("Email cannot be empty.", "email");
    }

    const normalised = value.trim().toLowerCase();

    if (!Email.PATTERN.test(normalised)) {
      throw new ValidationException(`"${normalised}" is not a valid email address.`, "email");
    }

    this._value = normalised;
  }

  get value(): string {
    return this._value;
  }

  equals(other: Email): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
