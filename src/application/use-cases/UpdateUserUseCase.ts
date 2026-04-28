import { NotFoundException } from "@/domain/exceptions/NotFoundException";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { UniqueId } from "@/domain/value-objects/UniqueId";

import { UserMapper } from "../mappers/UserMapper";
import type { UpdateUserDto } from "../dtos/UpdateUserDto";
import type { UserDto } from "../dtos/UserDto";

/**
 * Use Case: UpdateUser
 *
 * Applies partial mutations to an existing User aggregate.
 * Only the fields present in the DTO are changed.
 * Business rules (e.g. email must be different) are enforced by the entity.
 */
export class UpdateUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(dto: UpdateUserDto): Promise<UserDto> {
    const id = new UniqueId(dto.id);
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException("User", dto.id);
    }

    if (dto.firstName !== undefined || dto.lastName !== undefined) {
      const firstName = dto.firstName ?? user.name.firstName;
      const lastName = dto.lastName ?? user.name.lastName;
      user.changeName(firstName, lastName);
    }

    if (dto.email !== undefined) {
      user.changeEmail(dto.email);
    }

    await this.userRepository.update(user);

    return UserMapper.toDto(user);
  }
}
