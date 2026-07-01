export interface PaymentRequest {
  userId: number;
  amount: number;
  paymentMethodId: number;
}

export interface PaymentResponse {
  id: number;
  userId: number;
  ref: string;
  amount: number;
  statusId: number;
  paymentMethodId: number;
  createdAt: string;
}

export interface PaymentMethodRequest {
  userId: number;
  paymentMethodTypeId: number;
  details: Record<string, unknown>;
}

export interface PaymentMethodResponse {
  id: number;
  userId: number;
  paymentMethodTypeId: number;
  details: Record<string, unknown>;
  createdAt: string;
}
