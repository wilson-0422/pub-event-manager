export interface Ticket {
  id?: number;
  event_id: number;
  type: 'FREE' | 'STANDARD' | 'VIP';
  price: number;
  quantity: number;
  remaining: number;
  created_at?: string;
}
