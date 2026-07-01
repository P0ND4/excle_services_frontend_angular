import { ApiError } from './errors';

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  meta: {
    traceId: string;
    path: string;
    timestamp: string;
  };
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details: string | null;
  };
  meta: {
    traceId: string;
    path: string;
    timestamp: string;
  };
}

export function extractData<T>(body: ApiSuccessResponse<T>): T {
  if (body.success) return body.data;
  throw new ApiError('UNKNOWN', 'Respuesta inesperada del servidor');
}
