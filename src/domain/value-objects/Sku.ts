import { ValidationException } from "../exceptions/ValidationException";

/**
 * Value Object: Sku
 *
 * Stock Keeping Unit — an alphanumeric identifier for a product.
 * Stored normalised to UPPER_CASE. Allows letters, digits, hyphens and underscores.
 */
export class Sku {
  private static readonly PATTERN = /^[A-Z0-9_-]{2,32}$/;
  private readonly _value: string;

  constructor(value: string) {
    const normalised = value?.trim().toUpperCase();
    if (!normalised || !Sku.PATTERN.test(normalised)) {
      throw new ValidationException(
        "SKU must be 2-32 characters long and contain only letters, digits, hyphens or underscores.",
        "sku",
      );
    }
    this._value = normalised;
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
