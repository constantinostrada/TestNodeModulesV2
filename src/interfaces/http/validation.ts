/**
 * Schema-level input validation helpers for the interfaces layer.
 *
 * These functions check that the raw JSON body contains the expected keys
 * and types. Business rule validation (e.g. email format) is delegated to
 * the domain layer via value objects.
 */

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateCreateUserBody(body: unknown): ValidationResult {
  const errors: string[] = [];

  if (typeof body !== "object" || body === null) {
    return { valid: false, errors: ["Request body must be a JSON object."] };
  }

  const b = body as Record<string, unknown>;

  if (!isNonEmptyString(b.firstName)) errors.push("firstName is required and must be a string.");
  if (!isNonEmptyString(b.lastName)) errors.push("lastName is required and must be a string.");
  if (!isNonEmptyString(b.email)) errors.push("email is required and must be a string.");

  return { valid: errors.length === 0, errors };
}

export function validateUpdateUserBody(body: unknown): ValidationResult {
  const errors: string[] = [];

  if (typeof body !== "object" || body === null) {
    return { valid: false, errors: ["Request body must be a JSON object."] };
  }

  const b = body as Record<string, unknown>;

  const hasAtLeastOneField =
    b.firstName !== undefined || b.lastName !== undefined || b.email !== undefined;

  if (!hasAtLeastOneField) {
    errors.push("At least one of firstName, lastName, or email must be provided.");
  }

  if (b.firstName !== undefined && !isNonEmptyString(b.firstName)) {
    errors.push("firstName must be a non-empty string.");
  }
  if (b.lastName !== undefined && !isNonEmptyString(b.lastName)) {
    errors.push("lastName must be a non-empty string.");
  }
  if (b.email !== undefined && !isNonEmptyString(b.email)) {
    errors.push("email must be a non-empty string.");
  }

  return { valid: errors.length === 0, errors };
}
