import { User } from "@/domain/entities/User";

import type { UserDto } from "../dtos/UserDto";

/**
 * Mapper: UserMapper
 *
 * Converts domain User entities → UserDto plain objects.
 * Keeps the transformation logic in one place so use cases stay clean.
 */
export class UserMapper {
  static toDto(user: User): UserDto {
    return {
      id: user.id.value,
      firstName: user.name.firstName,
      lastName: user.name.lastName,
      fullName: user.name.fullName,
      email: user.email.value,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }

  static toDtoList(users: User[]): UserDto[] {
    return users.map(UserMapper.toDto);
  }
}
