export function responseSuccess<T>(
  data: T,
  message = 'Success',
  status = 200,
) {
  return {
    status,
    message,
    data,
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
