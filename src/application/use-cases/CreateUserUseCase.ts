import { User } from "@/domain/entities/User";
import { UserUniquenessService } from "@/domain/services/UserUniquenessService";
import { Email } from "@/domain/value-objects/Email";
import { PersonName } from "@/domain/value-objects/PersonName";
import { UniqueId } from "@/domain/value-objects/UniqueId";
import { IUserRepository } from "@/domain/repositories/IUserRepository";

import { ConflictException } from "../exceptions/ConflictException";
import { UserMapper } from "../mappers/UserMapper";
import type { CreateUserDto } from "../dtos/CreateUserDto";
import type { UserDto } from "../dtos/UserDto";

/**
 * Use Case: CreateUser
 *
 * Orchestrates:
 *  1. Validate uniqueness of email via domain service.
 *  2. Construct a User aggregate (domain validates field rules).
 *  3. Persist via the repository interface.
 *  4. Return a plain UserDto to the caller.
 *
 * Receives all external collaborators via constructor injection so the
 * use case remains fully testable without touching infrastructure.
 */
export class CreateUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly userUniquenessService: UserUniquenessService,
    private readonly generateId: () => string,
  ) {}

  async execute(dto: CreateUserDto): Promise<UserDto> {
    // 1. Build value objects (throws ValidationException on bad input)
    const email = new Email(dto.email);
    const name = new PersonName(dto.firstName, dto.lastName);

    // 2. Enforce uniqueness invariant
    const isAvailable = await this.userUniquenessService.isEmailAvailable(email);
    if (!isAvailable) {
      throw new ConflictException(`Email "${email.value}" is already registered.`);
    }

    // 3. Create the aggregate
    const user = new User(new UniqueId(this.generateId()), name, email);

    // 4. Persist
    await this.userRepository.save(user);

    // 5. Return DTO (never the raw entity)
    return UserMapper.toDto(user);
  }
}
