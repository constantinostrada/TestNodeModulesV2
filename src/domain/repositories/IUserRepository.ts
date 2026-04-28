import { User } from "../entities/User";
import { Email } from "../value-objects/Email";
import { UniqueId } from "../value-objects/UniqueId";

/**
 * Repository Interface: IUserRepository
 *
 * Describes WHAT persistence operations are possible for User aggregates.
 * The HOW is determined entirely by the infrastructure layer implementation.
 *
 * Domain and application layers depend on this interface only — never
 * on a concrete repository class.
 */
export interface IUserRepository {
  /** Persist a new User aggregate. */
  save(user: User): Promise<void>;

  /** Retrieve a User by its unique identifier. Returns null if not found. */
  findById(id: UniqueId): Promise<User | null>;

  /** Retrieve a User by email address. Returns null if not found. */
  findByEmail(email: Email): Promise<User | null>;

  /** Retrieve all Users. Should be paginated in production. */
  findAll(): Promise<User[]>;

  /** Update an existing User aggregate. */
  update(user: User): Promise<void>;

  /** Remove a User aggregate by its unique identifier. */
  delete(id: UniqueId): Promise<void>;
}
