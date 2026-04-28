import { NextResponse } from "next/server";

import { ApplicationException } from "@/application/exceptions/ApplicationException";
import { ConflictException } from "@/application/exceptions/ConflictException";

// NOTE: domain exceptions are intentionally NOT imported here — the
//       application layer is responsible for wrapping them when needed.
//       We handle them by duck-typing on the `code` property.

interface DomainLike {
  code: string;
  message: string;
}

function isDomainLike(err: unknown): err is DomainLike {
  return typeof err === "object" && err !== null && "code" in err && "message" in err;
}

/**
 * Maps exceptions from application/domain layers to HTTP responses.
 * Keep HTTP concerns (status codes, JSON shape) entirely in this layer.
 */
export function handleApiError(err: unknown): NextResponse {
  // Application-layer conflicts → 409
  if (err instanceof ConflictException) {
    return NextResponse.json({ error: err.message, code: err.code }, { status: 409 });
  }

  // Application-layer errors → 400 (generic)
  if (err instanceof ApplicationException) {
    return NextResponse.json({ error: err.message, code: err.code }, { status: 400 });
  }

  // Domain exceptions surface here when not re-wrapped by the application layer
  if (isDomainLike(err)) {
    if (err.code === "NOT_FOUND") {
      return NextResponse.json({ error: err.message, code: err.code }, { status: 404 });
    }
    if (err.code === "VALIDATION_ERROR") {
      return NextResponse.json({ error: err.message, code: err.code }, { status: 422 });
    }
  }

  // Unknown errors → 500 (never leak internals)
  return NextResponse.json(
    { error: "An unexpected error occurred.", code: "INTERNAL_ERROR" },
    { status: 500 },
  );
}
