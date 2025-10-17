export function responseSuccess<T>(
  data: T,
  message = 'Success',
  status = 200,
  page = 1,
  limit = 10,
  totalPages?: number,
) {
  return {
    status,
    message,
    data,
    page,
    limit,
    totalPages,
  };
}

export function responseError(
  message = 'Error',
  status = 500,
  data: any = null,
) {
  return {
    status,
    message,
    data,
  };
}
