import { ValidationException } from "../exceptions/ValidationException";

/**
 * Value Object: Money
 *
 * Represents a monetary amount (price) in a given currency.
 * Invariant: amount must be strictly greater than zero.
 *
 * Stored as a plain number (e.g. 19.99).  Currency defaults to "ARS" but is
 * fully configurable — pass it as the second constructor argument.
 */
export class Money {
  private readonly _amount: number;
  private readonly _currency: string;

  constructor(amount: number, currency: string = "ARS") {
    if (typeof amount !== "number" || !isFinite(amount)) {
      throw new ValidationException("Price must be a valid number.", "price");
    }

    if (amount <= 0) {
      throw new ValidationException("Price must be greater than zero.", "price");
    }

    if (!currency || currency.trim().length === 0) {
      throw new ValidationException("Currency cannot be empty.", "currency");
    }

    this._amount = amount;
    this._currency = currency.trim().toUpperCase();
  }

  get amount(): number {
    return this._amount;
  }

  get currency(): string {
    return this._currency;
  }

  equals(other: Money): boolean {
    return this._amount === other._amount && this._currency === other._currency;
  }

  toString(): string {
    return `${this._currency} ${this._amount.toFixed(2)}`;
  }
}
