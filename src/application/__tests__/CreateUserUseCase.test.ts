import { User } from "@/domain/entities/User";
import { Email } from "@/domain/value-objects/Email";
import { PersonName } from "@/domain/value-objects/PersonName";
import { UniqueId } from "@/domain/value-objects/UniqueId";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { UserUniquenessService } from "@/domain/services/UserUniquenessService";

import { ConflictException } from "../exceptions/ConflictException";
import { CreateUserUseCase } from "../use-cases/CreateUserUseCase";
import type { CreateUserDto } from "../dtos/CreateUserDto";

// ── Minimal in-memory stub ────────────────────────────────────────────────────

class StubUserRepository implements IUserRepository {
  private users: User[] = [];

  async save(user: User): Promise<void> {
    this.users.push(user);
  }
  async findById(id: UniqueId): Promise<User | null> {
    return this.users.find((u) => u.id.equals(id)) ?? null;
  }
  async findByEmail(email: Email): Promise<User | null> {
    return this.users.find((u) => u.email.equals(email)) ?? null;
  }
  async findAll(): Promise<User[]> {
    return [...this.users];
  }
  async update(user: User): Promise<void> {
    const idx = this.users.findIndex((u) => u.id.equals(user.id));
    if (idx !== -1) this.users[idx] = user;
  }
  async delete(id: UniqueId): Promise<void> {
    this.users = this.users.filter((u) => !u.id.equals(id));
  }

  seed(user: User) {
    this.users.push(user);
  }
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe("CreateUserUseCase", () => {
  let repository: StubUserRepository;
  let useCase: CreateUserUseCase;
  let idCounter: number;

  beforeEach(() => {
    repository = new StubUserRepository();
    const uniquenessService = new UserUniquenessService(repository);
    idCounter = 0;
    useCase = new CreateUserUseCase(uniquenessService, repository, uniquenessService, () => {
      idCounter++;
      return `generated-id-${idCounter}`;
    });

    // Re-create with correct argument order matching the constructor
    useCase = new CreateUserUseCase(repository, uniquenessService, () => {
      idCounter++;
      return `generated-id-${idCounter}`;
    });
  });

  const validDto: CreateUserDto = {
    firstName: "Alice",
    lastName: "Smith",
    email: "alice@example.com",
  };

  it("creates a user and returns a DTO", async () => {
    const result = await useCase.execute(validDto);

    expect(result.firstName).toBe("Alice");
    expect(result.lastName).toBe("Smith");
    expect(result.email).toBe("alice@example.com");
    expect(result.id).toBe("generated-id-1");
    expect(result.fullName).toBe("Alice Smith");
    expect(typeof result.createdAt).toBe("string");
  });

  it("persists the new user in the repository", async () => {
    await useCase.execute(validDto);
    const all = await repository.findAll();
    expect(all).toHaveLength(1);
  });

  it("throws ConflictException if the email is already taken", async () => {
    // Seed existing user with same email
    repository.seed(
      new User(
        new UniqueId("existing-id"),
        new PersonName("Bob", "Jones"),
        new Email("alice@example.com"),
      ),
    );

    await expect(useCase.execute(validDto)).rejects.toThrow(ConflictException);
  });

  it("throws when email is invalid (delegated to domain)", async () => {
    await expect(useCase.execute({ ...validDto, email: "bad-email" })).rejects.toThrow();
  });
});
