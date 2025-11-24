export class SuccessResponse {
  code: number;
  success: boolean;
  message: string;
  data?: any;

  constructor(message: string, data?: any, code = 0) {
    this.code = code;
    this.success = true;
    this.message = message;
    if (data) this.data = data;
  }
}
