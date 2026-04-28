/**
 * Base class for application-layer exceptions.
 * Wraps domain or infrastructure errors in a transport-agnostic shape.
 */
export class ApplicationException extends Error {
  public readonly code: string;

  constructor(message: string, code: string) {
    super(message);
    this.name = "ApplicationException";
    this.code = code;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
