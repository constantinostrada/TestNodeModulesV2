import { IUserRepository } from "@/domain/repositories/IUserRepository";

import { UserMapper } from "../mappers/UserMapper";
import type { UserDto } from "../dtos/UserDto";

/**
 * Use Case: ListUsers
 *
 * Returns all users as plain DTOs.
 * In production, extend the DTO to include pagination parameters.
 */
export class ListUsersUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(): Promise<UserDto[]> {
    const users = await this.userRepository.findAll();
    return UserMapper.toDtoList(users);
  }
}
