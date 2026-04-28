import { User } from "@/domain/entities/User";
import { Email } from "@/domain/value-objects/Email";
import { PersonName } from "@/domain/value-objects/PersonName";
import { UniqueId } from "@/domain/value-objects/UniqueId";
import { IUserRepository } from "@/domain/repositories/IUserRepository";

/**
 * Infrastructure: InMemoryUserRepository
 *
 * Implements IUserRepository using an in-memory Map.
 * Useful for development, testing, and as a reference implementation.
 *
 * Replace with a real DB adapter (e.g. PrismaUserRepository) for production.
 *
 * NOTE: Each stored entry is cloned on read/write to maintain aggregate
 *       isolation — the repository never hands out internal references.
 */
export class InMemoryUserRepository implements IUserRepository {
  private readonly store = new Map<string, SerializedUser>();

  async save(user: User): Promise<void> {
    this.store.set(user.id.value, this.serialize(user));
  }

  async findById(id: UniqueId): Promise<User | null> {
    const record = this.store.get(id.value);
    return record ? this.deserialize(record) : null;
  }

  async findByEmail(email: Email): Promise<User | null> {
    for (const record of this.store.values()) {
      if (record.email === email.value) {
        return this.deserialize(record);
      }
    }
    return null;
  }

  async findAll(): Promise<User[]> {
    return Array.from(this.store.values()).map((r) => this.deserialize(r));
  }

  async update(user: User): Promise<void> {
    this.store.set(user.id.value, this.serialize(user));
  }

  async delete(id: UniqueId): Promise<void> {
    this.store.delete(id.value);
  }

  // ── Private helpers ──────────────────────────────────────────────────

  private serialize(user: User): SerializedUser {
    return {
      id: user.id.value,
      firstName: user.name.firstName,
      lastName: user.name.lastName,
      email: user.email.value,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }

  private deserialize(record: SerializedUser): User {
    return new User(
      new UniqueId(record.id),
      new PersonName(record.firstName, record.lastName),
      new Email(record.email),
      new Date(record.createdAt),
      new Date(record.updatedAt),
    );
  }
}

/** Internal shape used by the in-memory store — never exposed externally. */
interface SerializedUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}
