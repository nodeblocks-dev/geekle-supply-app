import {OrderStatus} from '../types/order';

export function parseOrderStatus(status: string): OrderStatus {
  switch (status.toLowerCase()) {
    case 'pending':
      return OrderStatus.PENDING;
    case 'accepted':
      return OrderStatus.ACCEPTED;
    case 'closed':
      return OrderStatus.CLOSED;
    case 'processing':
      return OrderStatus.PROCESSING;
    case 'canceled':
      return OrderStatus.CANCELED;
    default:
      return OrderStatus.PENDING;
  }
}
