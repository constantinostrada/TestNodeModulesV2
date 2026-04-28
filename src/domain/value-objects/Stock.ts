import { ValidationException } from "../exceptions/ValidationException";

/**
 * Value Object: Stock
 *
 * Represents the quantity of units available in inventory.
 * Invariant: quantity must be a non-negative integer (≥ 0).
 */
export class Stock {
  private readonly _quantity: number;

  constructor(quantity: number) {
    if (typeof quantity !== "number" || !isFinite(quantity)) {
      throw new ValidationException("Stock must be a valid number.", "stock");
    }

    if (!Number.isInteger(quantity)) {
      throw new ValidationException("Stock must be an integer.", "stock");
    }

    if (quantity < 0) {
      throw new ValidationException("Stock cannot be negative.", "stock");
    }

    this._quantity = quantity;
  }

  get quantity(): number {
    return this._quantity;
  }

  equals(other: Stock): boolean {
    return this._quantity === other._quantity;
  }

  toString(): string {
    return `${this._quantity}`;
  }
}
