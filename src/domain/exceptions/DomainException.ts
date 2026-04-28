/**
 * Base class for all domain-layer exceptions.
 * Infrastructure and application layers catch and re-wrap these as needed.
 */
export class DomainException extends Error {
  public readonly code: string;

  constructor(message: string, code: string) {
    super(message);
    this.name = "DomainException";
    this.code = code;
    // Restore prototype chain in transpiled ES5
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
