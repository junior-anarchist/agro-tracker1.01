export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errorCode?: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

export interface PaginatedResponse<T = unknown> {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  data: T[];
}

export interface ApiError {
  success: false;
  message: string;
  errorCode: string;
}
