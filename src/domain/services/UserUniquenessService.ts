import { Email } from "../value-objects/Email";
import { IUserRepository } from "../repositories/IUserRepository";

/**
 * Domain Service: UserUniquenessService
 *
 * Handles the "is this email already taken?" rule — a business rule that
 * requires querying the repository, so it cannot live inside the User
 * entity itself (entities must be self-contained and never hold I/O deps).
 *
 * Receives its dependency (IUserRepository) via constructor injection.
 */
export class UserUniquenessService {
  constructor(private readonly userRepository: IUserRepository) {}

  /**
   * Returns true if the given email is NOT already registered.
   */
  async isEmailAvailable(email: Email): Promise<boolean> {
    const existing = await this.userRepository.findByEmail(email);
    return existing === null;
  }
}
