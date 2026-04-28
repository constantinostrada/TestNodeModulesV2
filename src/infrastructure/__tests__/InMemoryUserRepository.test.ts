import { User } from "@/domain/entities/User";
import { NotFoundException } from "@/domain/exceptions/NotFoundException";
import { Email } from "@/domain/value-objects/Email";
import { PersonName } from "@/domain/value-objects/PersonName";
import { UniqueId } from "@/domain/value-objects/UniqueId";

import { InMemoryUserRepository } from "../repositories/InMemoryUserRepository";

function makeUser(id: string, email: string = `${id}@example.com`): User {
  return new User(
    new UniqueId(id),
    new PersonName("Test", "User"),
    new Email(email),
  );
}

describe("InMemoryUserRepository", () => {
  let repo: InMemoryUserRepository;

  beforeEach(() => {
    repo = new InMemoryUserRepository();
  });

  it("saves and retrieves a user by id", async () => {
    const user = makeUser("u1");
    await repo.save(user);

    const found = await repo.findById(new UniqueId("u1"));
    expect(found).not.toBeNull();
    expect(found!.id.value).toBe("u1");
  });

  it("returns null when user is not found by id", async () => {
    const result = await repo.findById(new UniqueId("non-existent"));
    expect(result).toBeNull();
  });

  it("finds a user by email", async () => {
    const user = makeUser("u2", "specific@example.com");
    await repo.save(user);

    const found = await repo.findByEmail(new Email("specific@example.com"));
    expect(found).not.toBeNull();
    expect(found!.email.value).toBe("specific@example.com");
  });

  it("returns null when email is not found", async () => {
    const result = await repo.findByEmail(new Email("ghost@example.com"));
    expect(result).toBeNull();
  });

  it("lists all saved users", async () => {
    await repo.save(makeUser("a1"));
    await repo.save(makeUser("a2"));
    await repo.save(makeUser("a3"));

    const all = await repo.findAll();
    expect(all).toHaveLength(3);
  });

  it("updates an existing user", async () => {
    const user = makeUser("upd-1");
    await repo.save(user);

    user.changeName("Updated", "Name");
    await repo.update(user);

    const found = await repo.findById(new UniqueId("upd-1"));
    expect(found!.name.fullName).toBe("Updated Name");
  });

  it("deletes a user by id", async () => {
    await repo.save(makeUser("del-1"));
    await repo.delete(new UniqueId("del-1"));

    const found = await repo.findById(new UniqueId("del-1"));
    expect(found).toBeNull();
  });

  it("returns isolated copies — mutations do not affect the store", async () => {
    const user = makeUser("iso-1");
    await repo.save(user);

    const retrieved = await repo.findById(new UniqueId("iso-1"));
    retrieved!.changeName("Mutated", "Copy");

    const original = await repo.findById(new UniqueId("iso-1"));
    expect(original!.name.fullName).toBe("Test User");
  });
});
