import { ValidationException } from "../exceptions/ValidationException";

/**
 * Value Object: Money
 *
 * Represents a monetary amount (two decimal places) with an ISO-4217 currency code.
 * Amount is stored as a number; it is the caller's responsibility to pass a
 * value already rounded to the required precision.
 */
export class Money {
  private readonly _amount: number;
  private readonly _currency: string;

  constructor(amount: number, currency = "USD") {
    if (!Number.isFinite(amount) || amount < 0) {
      throw new ValidationException(
        "Price amount must be a non-negative finite number.",
        "price",
      );
    }
    const normalised = currency?.trim().toUpperCase();
    if (!normalised || normalised.length !== 3) {
      throw new ValidationException(
        "Currency must be a valid 3-letter ISO-4217 code.",
        "currency",
      );
    }
    this._amount = Math.round(amount * 100) / 100;
    this._currency = normalised;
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
