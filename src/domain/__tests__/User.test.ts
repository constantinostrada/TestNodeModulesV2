import { User } from "../entities/User";
import { ValidationException } from "../exceptions/ValidationException";
import { Email } from "../value-objects/Email";
import { PersonName } from "../value-objects/PersonName";
import { UniqueId } from "../value-objects/UniqueId";

function makeUser(overrides: Partial<{ id: string; firstName: string; lastName: string; email: string }> = {}): User {
  return new User(
    new UniqueId(overrides.id ?? "user-1"),
    new PersonName(overrides.firstName ?? "Alice", overrides.lastName ?? "Smith"),
    new Email(overrides.email ?? "alice@example.com"),
  );
}

describe("User entity", () => {
  it("creates a User with valid data", () => {
    const user = makeUser();
    expect(user.id.value).toBe("user-1");
    expect(user.name.fullName).toBe("Alice Smith");
    expect(user.email.value).toBe("alice@example.com");
  });

  describe("changeName", () => {
    it("updates the name and bumps updatedAt", () => {
      const user = makeUser();
      const before = user.updatedAt;

      // ensure enough time difference
      jest.useFakeTimers();
      jest.advanceTimersByTime(10);
      user.changeName("Bob", "Jones");
      jest.useRealTimers();

      expect(user.name.fullName).toBe("Bob Jones");
      expect(user.updatedAt.getTime()).toBeGreaterThanOrEqual(before.getTime());
    });

    it("throws if new first name is blank", () => {
      const user = makeUser();
      expect(() => user.changeName("", "Jones")).toThrow(ValidationException);
    });
  });

  describe("changeEmail", () => {
    it("updates the email when the new address is different", () => {
      const user = makeUser();
      user.changeEmail("new@example.com");
      expect(user.email.value).toBe("new@example.com");
    });

    it("throws if the new email is the same as the current one", () => {
      const user = makeUser({ email: "alice@example.com" });
      expect(() => user.changeEmail("alice@example.com")).toThrow(ValidationException);
    });

    it("throws if the new email is invalid", () => {
      const user = makeUser();
      expect(() => user.changeEmail("not-an-email")).toThrow(ValidationException);
    });
  });

  describe("equals", () => {
    it("considers two users with the same id to be equal", () => {
      const a = makeUser({ id: "shared-id" });
      const b = makeUser({ id: "shared-id", email: "other@example.com" });
      expect(a.equals(b)).toBe(true);
    });

    it("considers two users with different ids to be unequal", () => {
      const a = makeUser({ id: "id-1" });
      const b = makeUser({ id: "id-2" });
      expect(a.equals(b)).toBe(false);
    });
  });
});
