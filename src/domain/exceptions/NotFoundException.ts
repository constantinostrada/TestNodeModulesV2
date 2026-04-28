import { DomainException } from "./DomainException";

/**
 * Thrown when a requested aggregate or entity cannot be found.
 */
export class NotFoundException extends DomainException {
  constructor(resource: string, identifier: string) {
    super(`${resource} with identifier "${identifier}" was not found.`, "NOT_FOUND");
    this.name = "NotFoundException";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
