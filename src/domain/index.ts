// Entities
export { User } from "./entities/User";

// Value Objects
export { Email } from "./value-objects/Email";
export { PersonName } from "./value-objects/PersonName";
export { UniqueId } from "./value-objects/UniqueId";

// Repository Interfaces
export type { IUserRepository } from "./repositories/IUserRepository";

// Domain Services
export { UserUniquenessService } from "./services/UserUniquenessService";

// Exceptions
export { DomainException } from "./exceptions/DomainException";
export { NotFoundException } from "./exceptions/NotFoundException";
export { ValidationException } from "./exceptions/ValidationException";
