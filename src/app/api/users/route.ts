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
 * API Route: /api/users
 *
 * Next.js App Router route handler — this is the thinnest possible
 * adapter between the framework and the application layer.
 *
 * Business logic lives in use cases. HTTP translation lives in the
 * controller. This file does nothing but wire them to Next.js.
 */

const controller = new UserController(
  createUserUseCase,
  getUserByIdUseCase,
  listUsersUseCase,
  updateUserUseCase,
  deleteUserUseCase,
);

export async function GET(req: NextRequest) {
  return controller.handleList(req);
}

export async function POST(req: NextRequest) {
  return controller.handleCreate(req);
}
