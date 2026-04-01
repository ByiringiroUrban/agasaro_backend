export interface PaginationOptions {
  page: number;
  limit: number;
  skip: number;
}

export const parsePagination = (page?: string, limit?: string): PaginationOptions => {
  const safePage = Math.max(Number(page) || 1, 1);
  const safeLimit = Math.min(Math.max(Number(limit) || 10, 1), 100);

  return {
    page: safePage,
    limit: safeLimit,
    skip: (safePage - 1) * safeLimit
  };
};
