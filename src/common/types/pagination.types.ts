/**
 * Shared pagination types for list endpoints.
 * Use when you add paginated repository/service methods.
 */
export interface PaginationOptions {
  page?: number;
  limit?: number;
  sort?: string;
}

export interface PaginatedResult<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
