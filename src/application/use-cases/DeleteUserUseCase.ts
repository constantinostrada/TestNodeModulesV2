import { NotFoundException } from "@/domain/exceptions/NotFoundException";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { UniqueId } from "@/domain/value-objects/UniqueId";

/**
 * DTO: DeleteUserDto
 */
export interface DeleteUserDto {
  id: string;
}

/**
 * Use Case: DeleteUser
 *
 * Verifies the User exists before issuing a delete command.
 */
export class DeleteUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(dto: DeleteUserDto): Promise<void> {
    const id = new UniqueId(dto.id);
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException("User", dto.id);
    }

    await this.userRepository.delete(id);
  }
}
