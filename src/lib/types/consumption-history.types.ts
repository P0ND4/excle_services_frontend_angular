export interface ConsumeUserServiceResponse {
  id: number;
  serviceName: string;
  price: number;
  method?: string;
  responseCode?: number;
  path?: string;
  response?: string;
  createdAt: string;
}

export interface ConsumptionHistoryResponse {
  items: ConsumeUserServiceResponse[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  totalSpent: number;
}