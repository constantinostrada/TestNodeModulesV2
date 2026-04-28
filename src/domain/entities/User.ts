import { ValidationException } from "../exceptions/ValidationException";
import { Email } from "../value-objects/Email";
import { PersonName } from "../value-objects/PersonName";
import { UniqueId } from "../value-objects/UniqueId";

/**
 * Entity: User
 *
 * Core aggregate root. Owns its own invariants — no external
 * service may mutate a User without going through these methods.
 */
export class User {
  private readonly _id: UniqueId;
  private _name: PersonName;
  private _email: Email;
  private _createdAt: Date;
  private _updatedAt: Date;

  constructor(
    id: UniqueId,
    name: PersonName,
    email: Email,
    createdAt: Date = new Date(),
    updatedAt: Date = new Date(),
  ) {
    this._id = id;
    this._name = name;
    this._email = email;
    this._createdAt = createdAt;
    this._updatedAt = updatedAt;
  }

  // ── Accessors ────────────────────────────────────────────────────────

  get id(): UniqueId {
    return this._id;
  }

  get name(): PersonName {
    return this._name;
  }

  get email(): Email {
    return this._email;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // ── Domain behaviour ─────────────────────────────────────────────────

  /**
   * Change the user's display name.
   * Both parts are validated by the PersonName value object.
   */
  changeName(firstName: string, lastName: string): void {
    this._name = new PersonName(firstName, lastName);
    this._updatedAt = new Date();
  }

  /**
   * Change the user's email address.
   * The new address is validated by the Email value object.
   */
  changeEmail(newEmail: string): void {
    const candidate = new Email(newEmail);
    if (candidate.equals(this._email)) {
      throw new ValidationException(
        "New email must be different from the current email.",
        "email",
      );
    }
    this._email = candidate;
    this._updatedAt = new Date();
  }

  equals(other: User): boolean {
    return this._id.equals(other._id);
  }
}
