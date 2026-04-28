import { NextRequest, NextResponse } from "next/server";

import type { CreateUserUseCase } from "@/application/use-cases/CreateUserUseCase";
import type { DeleteUserUseCase } from "@/application/use-cases/DeleteUserUseCase";
import type { GetUserByIdUseCase } from "@/application/use-cases/GetUserByIdUseCase";
import type { ListUsersUseCase } from "@/application/use-cases/ListUsersUseCase";
import type { UpdateUserUseCase } from "@/application/use-cases/UpdateUserUseCase";

import { handleApiError } from "../errorHandler";
import { validateCreateUserBody, validateUpdateUserBody } from "../validation";

/**
 * Controller: UserController
 *
 * Thin adapter between Next.js HTTP routes and application use cases.
 * Responsibilities:
 *  - Parse / validate raw HTTP input (schema only, never business rules)
 *  - Call the correct use case
 *  - Serialise the DTO response
 *  - Map exceptions to HTTP status codes via handleApiError
 *
 * Receives all use cases via constructor for full testability.
 */
export class UserController {
  constructor(
    private readonly createUser: CreateUserUseCase,
    private readonly getUserById: GetUserByIdUseCase,
    private readonly listUsers: ListUsersUseCase,
    private readonly updateUser: UpdateUserUseCase,
    private readonly deleteUser: DeleteUserUseCase,
  ) {}

  /** GET /api/users */
  async handleList(_req: NextRequest): Promise<NextResponse> {
    try {
      const users = await this.listUsers.execute();
      return NextResponse.json({ data: users }, { status: 200 });
    } catch (err) {
      return handleApiError(err);
    }
  }

  /** POST /api/users */
  async handleCreate(req: NextRequest): Promise<NextResponse> {
    try {
      const body: unknown = await req.json();
      const { valid, errors } = validateCreateUserBody(body);

      if (!valid) {
        return NextResponse.json({ error: "Validation failed.", details: errors }, { status: 422 });
      }

      const dto = body as { firstName: string; lastName: string; email: string };
      const user = await this.createUser.execute(dto);

      return NextResponse.json({ data: user }, { status: 201 });
    } catch (err) {
      return handleApiError(err);
    }
  }

  /** GET /api/users/[id] */
  async handleGetById(_req: NextRequest, id: string): Promise<NextResponse> {
    try {
      const user = await this.getUserById.execute({ id });
      return NextResponse.json({ data: user }, { status: 200 });
    } catch (err) {
      return handleApiError(err);
    }
  }

  /** PATCH /api/users/[id] */
  async handleUpdate(req: NextRequest, id: string): Promise<NextResponse> {
    try {
      const body: unknown = await req.json();
      const { valid, errors } = validateUpdateUserBody(body);

      if (!valid) {
        return NextResponse.json({ error: "Validation failed.", details: errors }, { status: 422 });
      }

      const dto = { id, ...(body as Record<string, string>) };
      const user = await this.updateUser.execute(dto);

      return NextResponse.json({ data: user }, { status: 200 });
    } catch (err) {
      return handleApiError(err);
    }
  }

  /** DELETE /api/users/[id] */
  async handleDelete(_req: NextRequest, id: string): Promise<NextResponse> {
    try {
      await this.deleteUser.execute({ id });
      return new NextResponse(null, { status: 204 });
    } catch (err) {
      return handleApiError(err);
    }
  }
}
