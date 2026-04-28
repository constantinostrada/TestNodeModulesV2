import { ValidationException } from "../exceptions/ValidationException";

/**
 * Value Object: Sku
 *
 * Represents a Stock Keeping Unit identifier.
 * Valid format: one or more uppercase letters, digits, or hyphens — no spaces,
 * no lowercase, no special characters beyond hyphen.
 *
 * Pattern: [A-Z0-9-]+
 * Examples: "BOOT-001", "TSHIRT-RED-XL", "SKU42"
 */
export class Sku {
  private static readonly PATTERN = /^[A-Z0-9-]+$/;

  private readonly _value: string;

  constructor(value: string) {
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new ValidationException("SKU cannot be empty.", "sku");
    }

    const trimmed = value.trim();

    if (!Sku.PATTERN.test(trimmed)) {
      throw new ValidationException(
        `"${trimmed}" is not a valid SKU. Only uppercase letters, digits, and hyphens are allowed.`,
        "sku",
      );
    }

    this._value = trimmed;
  }

  get value(): string {
    return this._value;
  }

  equals(other: Sku): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
