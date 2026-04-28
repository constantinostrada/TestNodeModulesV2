import { type NextRequest } from "next/server";

import {
  createUserUseCase,
  getUserByIdUseCase,
  listUsersUseCase,
  updateUserUseCase,
  deleteUserUseCase,
} from "@/infrastructure/container";
import { UserController } from "@/interfaces/http/controllers/UserController";

/**
 * API Route: /api/users/[id]
 *
 * Handles per-resource operations for a single User.
 */

const controller = new UserController(
  createUserUseCase,
  getUserByIdUseCase,
  listUsersUseCase,
  updateUserUseCase,
  deleteUserUseCase,
);

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return controller.handleGetById(req, id);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return controller.handleUpdate(req, id);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return controller.handleDelete(req, id);
}
