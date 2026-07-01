export interface UserServiceRequest {
  userId: number;
  serviceId: number;
  statusId: number;
  serviceLimit?: number;
}

export interface UserServiceResponse {
  id: number;
  userId: number;
  serviceId: number;
  statusId: number;
  serviceLimit?: number;
  alarmEnabled: boolean;
  alarmLimit?: number;
  serviceName: string;
  serviceDescription?: string;
  servicePrice: number;
  createdAt: string;
}

export interface CreateUserServicePayload {
  serviceId: number;
}

export interface UpdateAlarmPayload {
  alarmEnabled: boolean;
  alarmLimit?: number | null;
}

