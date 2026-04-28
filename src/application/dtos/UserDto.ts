/**
 * DTO: UserDto
 *
 * The output contract for User data crossing the application boundary.
 * Plain data object — no domain types, no classes.
 * Safe to serialise directly to JSON.
 */
export interface UserDto {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  createdAt: string; // ISO-8601
  updatedAt: string; // ISO-8601
}
