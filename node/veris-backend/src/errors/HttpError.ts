export class HttpError extends Error {
  code: number;
  success: boolean = false;
  errorData?: any[];

  constructor(code: number, message: string, errorData?: any[]) {
    super(message);
    this.code = code;
    this.errorData = errorData ?? [];
  }
}