/**
 * DTO: CreateUserDto
 *
 * Input contract for the CreateUser use case.
 * Raw strings from the transport layer — the domain will validate them.
 */
export interface CreateUserDto {
  firstName: string;
  lastName: string;
  email: string;
}
