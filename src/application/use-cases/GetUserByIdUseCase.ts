import { NotFoundException } from "@/domain/exceptions/NotFoundException";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { UniqueId } from "@/domain/value-objects/UniqueId";

import { UserMapper } from "../mappers/UserMapper";
import type { UserDto } from "../dtos/UserDto";

/**
 * DTO: GetUserByIdDto
 */
export interface GetUserByIdDto {
  id: string;
}

/**
 * Use Case: GetUserById
 *
 * Fetches a single User aggregate by its identifier and returns a plain DTO.
 */
export class GetUserByIdUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(dto: GetUserByIdDto): Promise<UserDto> {
    const id = new UniqueId(dto.id);
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException("User", dto.id);
    }

    return UserMapper.toDto(user);
  }
}
