export interface Registration {
  id?: number;
  event_id: number;
  user_id: number;
  ticket_id: number;
  status: 'REGISTERED' | 'CANCELLED' | 'ATTENDED';
  registered_at?: string;
}
