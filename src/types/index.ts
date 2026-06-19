export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
}

export interface EnquiryRecord extends EnquiryPayload {
  id: string;
  created_at: string;
}

export interface ApiSuccessResponse<T = undefined> {
  success: true;
  message: string;
  data?: T;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string>;
}
