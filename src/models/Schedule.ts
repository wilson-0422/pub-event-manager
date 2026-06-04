export interface Schedule {
  id?: number;
  event_id: number;
  title: string;
  speaker?: string;
  start_time: string;
  end_time: string;
  location?: string;
  created_at?: string;
}
