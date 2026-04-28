import { DomainException } from "./DomainException";

/**
 * Thrown when a domain entity or value object receives invalid data.
 */
export class ValidationException extends DomainException {
  public readonly field?: string;

  constructor(message: string, field?: string) {
    super(message, "VALIDATION_ERROR");
    this.name = "ValidationException";
    this.field = field;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
