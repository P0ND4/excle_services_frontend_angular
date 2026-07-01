export interface TokenRequest {
  userId: number;
  name: string;
  token: string;
  statusId: number;
}

export interface TokenResponse {
  id: number;
  userId: number;
  name: string;
  token: string;
  statusId: number;
  createdAt: string;
}

export interface TokenGenerationResponse {
  id: number;
  plainKey: string;
}

export interface TokenListItem {
  id: number;
  name: string;
  maskedToken: string;
  statusId: number;
  serviceName?: string;
  createdAt: string;
}

