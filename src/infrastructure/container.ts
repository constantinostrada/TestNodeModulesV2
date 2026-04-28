import { v4 as uuidv4 } from "uuid";

import { UserUniquenessService } from "@/domain/services/UserUniquenessService";
import { CreateUserUseCase } from "@/application/use-cases/CreateUserUseCase";
import { DeleteUserUseCase } from "@/application/use-cases/DeleteUserUseCase";
import { GetUserByIdUseCase } from "@/application/use-cases/GetUserByIdUseCase";
import { ListUsersUseCase } from "@/application/use-cases/ListUsersUseCase";
import { UpdateUserUseCase } from "@/application/use-cases/UpdateUserUseCase";

import { InMemoryUserRepository } from "./repositories/InMemoryUserRepository";

/**
 * Composition Root / DI Container
 *
 * Wires the dependency graph together. This is the ONLY place in the
 * codebase where concrete infrastructure classes are instantiated.
 *
 * Interfaces and application layers only ever see the abstractions —
 * they receive pre-built use case instances from here.
 *
 * In production, swap InMemoryUserRepository for a real implementation
 * (e.g. PrismaUserRepository) without changing any other file.
 *
 * NOTE: For a serverless / edge runtime that creates a new context per
 *       request, consider persisting the repository singleton via a
 *       module-level variable or a proper DI framework (e.g. tsyringe).
 */

// ── Singleton repository (module-scoped) ────────────────────────────────────
const userRepository = new InMemoryUserRepository();

// ── Domain services ──────────────────────────────────────────────────────────
const userUniquenessService = new UserUniquenessService(userRepository);

// ── Use cases ────────────────────────────────────────────────────────────────
export const createUserUseCase = new CreateUserUseCase(
  userRepository,
  userUniquenessService,
  uuidv4,
);

export const getUserByIdUseCase = new GetUserByIdUseCase(userRepository);

export const listUsersUseCase = new ListUsersUseCase(userRepository);

export const updateUserUseCase = new UpdateUserUseCase(userRepository);

export const deleteUserUseCase = new DeleteUserUseCase(userRepository);
