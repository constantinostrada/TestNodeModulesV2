import { ApplicationException } from "./ApplicationException";

/**
 * Thrown when an operation would violate a uniqueness constraint.
 * The interfaces layer should map this to HTTP 409.
 */
export class ConflictException extends ApplicationException {
  constructor(message: string) {
    super(message, "CONFLICT");
    this.name = "ConflictException";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
