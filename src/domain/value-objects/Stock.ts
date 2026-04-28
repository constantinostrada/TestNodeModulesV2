/**
 * Value Object: Stock
 *
 * Encapsulates stock quantity with validation.
 * Must be non-negative integer.
 */
export class Stock {
  private readonly _quantity: number;

  constructor(quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 0) {
      throw new Error("Stock quantity must be a non-negative integer");
    }

    this._quantity = quantity;
  }

  get quantity(): number {
    return this._quantity;
  }

  isCritical(threshold: number = 5): boolean {
    return this._quantity < threshold;
  }

  isOutOfStock(): boolean {
    return this._quantity === 0;
  }

  equals(other: Stock): boolean {
    return this._quantity === other._quantity;
  }

  toString(): string {
    return this._quantity.toString();
  }
}
