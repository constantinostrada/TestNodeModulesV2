import { ValidationException } from "../exceptions/ValidationException";

/**
 * Value Object: UniqueId
 *
 * Wraps a string identifier and guarantees it is never empty.
 * Equality is determined by value, not reference.
 */
export class UniqueId {
  private readonly _value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationException("UniqueId cannot be empty.", "id");
    }
    this._value = value.trim();
  }

  get value(): string {
    return this._value;
  }

  equals(other: UniqueId): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
