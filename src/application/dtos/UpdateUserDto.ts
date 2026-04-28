/**
 * DTO: UpdateUserDto
 *
 * Input contract for the UpdateUser use case.
 * All fields except `id` are optional to support partial updates.
 */
export interface UpdateUserDto {
  id: string;
  firstName?: string;
  lastName?: string;
  email?: string;
}
