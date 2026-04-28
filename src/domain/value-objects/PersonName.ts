import { ValidationException } from "../exceptions/ValidationException";

/**
 * Value Object: PersonName
 *
 * Captures a person's full name, splitting it into first and last parts.
 * Both parts are required and must not be blank.
 */
export class PersonName {
  private readonly _firstName: string;
  private readonly _lastName: string;

  constructor(firstName: string, lastName: string) {
    if (!firstName || firstName.trim().length === 0) {
      throw new ValidationException("First name cannot be empty.", "firstName");
    }
    if (!lastName || lastName.trim().length === 0) {
      throw new ValidationException("Last name cannot be empty.", "lastName");
    }

    this._firstName = firstName.trim();
    this._lastName = lastName.trim();
  }

  get firstName(): string {
    return this._firstName;
  }

  get lastName(): string {
    return this._lastName;
  }

  get fullName(): string {
    return `${this._firstName} ${this._lastName}`;
  }

  equals(other: PersonName): boolean {
    return this._firstName === other._firstName && this._lastName === other._lastName;
  }

  toString(): string {
    return this.fullName;
  }
}
