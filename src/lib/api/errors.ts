export interface ApiErrorDetail {
  field: string;
  message: string;
}

export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public details?: string | ApiErrorDetail[],
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message = 'No autenticado') {
    super('UNAUTHORIZED', message);
  }
}

export class ValidationError extends ApiError {
  constructor(message: string, details?: string | ApiErrorDetail[]) {
    super('VALIDATION_ERROR', message, details);
  }
}

export class NotFoundError extends ApiError {
  constructor(message = 'Recurso no encontrado') {
    super('NOT_FOUND', message);
  }
}

export class ServerError extends ApiError {
  constructor(message = 'Error del servidor') {
    super('SERVER_ERROR', message);
  }
}

export function handleApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  if (typeof error === 'object' && error !== null) {
    const err = error as Record<string, unknown>;
    if (err['code'] === 'EX0106') return new UnauthorizedError('Token inválido o expirado');
    if (err['code'] === 'EX1001')
      return new ValidationError(
        'Uno o más campos tienen errores.',
        typeof err['details'] === 'string'
          ? err['details']
          : (err['details'] as ApiErrorDetail[] | undefined),
      );
    if (err['code'] === 'EX0101') return new ValidationError('Datos inválidos', err['details'] as string);
  }

  return new ServerError('Error de conexión');
}
