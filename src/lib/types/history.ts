export interface HistoryItemDto {
  id: number;
  historyTypeName: string;
  action: string;
  createdAt: string;
}

export interface HistoryListResponse {
  items: HistoryItemDto[];
  totalCount: number;
  page: number;
  pageSize: number;
}

export interface HistoryType {
  id: number;
  name: string;
  description?: string;
}
