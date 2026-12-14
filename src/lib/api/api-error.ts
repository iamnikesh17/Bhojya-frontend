import type { ApiErrorBody } from "./types";

/** Stable error codes from the backend. Add new ones here as features grow. */
export const ERROR_CODES = {
  VALIDATION: "ERR-0002",
  UNAUTHORIZED: "ERR-0100",
  INVALID_CREDENTIALS: "ERR-0104",
  EMAIL_NOT_VERIFIED: "ERR-0105",
  NOT_FOUND: "ERR-0001",
  ACCESS_DENIED: "ERR-0004",
  INSUFFICIENT_PERMISSION: "ERR-0106",
  // Frontend-only codes (the request never got a proper API answer)
  NETWORK: "NETWORK_ERROR",
  UNKNOWN: "UNKNOWN_ERROR",
} as const;

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

type ApiErrorParams = {
  statusCode: number;
  code: string;
  message: string;
  meta?: unknown;
};

export class ApiError extends Error {
  readonly statusCode: number;
  readonly code: string;
  readonly meta?: unknown;

  constructor({ statusCode, code, message, meta }: ApiErrorParams) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.code = code;
    this.meta = meta;
  }

  /** Usage: if (error.is(ERROR_CODES.EMAIL_NOT_VERIFIED)) { ... } */
  is(code: ErrorCode): boolean {
    return this.code === code;
  }
}

/** Type guard: lets TypeScript know `error` is an ApiError inside an if-block. */
export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

function isApiErrorBody(payload: unknown): payload is ApiErrorBody {
  return (
    typeof payload === "object" &&
    payload !== null &&
    "statusCode" in payload &&
    "error" in payload &&
    "message" in payload
  );
}

/** Turns whatever the server sent back into one predictable ApiError. */
export function toApiError(status: number, payload: unknown): ApiError {
  if (isApiErrorBody(payload)) {
    const message = Array.isArray(payload.message)
      ? payload.message.join(", ")
      : payload.message;

    return new ApiError({
      statusCode: payload.statusCode,
      code: payload.error,
      message,
      meta: payload.meta,
    });
  }

  return new ApiError({
    statusCode: status,
    code: ERROR_CODES.UNKNOWN,
    message: "Something went wrong. Please try again.",
  });
}

/** A message that is always safe to show the user, whatever was thrown. */
export function getErrorMessage(error: unknown): string {
  if (isApiError(error)) return error.message;
  return "Something went wrong. Please try again.";
}

/** True when the user is simply not logged in (missing or expired cookie). */
export function isUnauthorizedError(error: unknown): boolean {
  return (
    isApiError(error) &&
    (error.is(ERROR_CODES.UNAUTHORIZED) || error.statusCode === 401)
  );
}
