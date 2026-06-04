export interface Event {
  id?: number;
  title: string;
  description?: string;
  venue_id?: number;
  organizer_id?: number;
  start_time: string;
  end_time: string;
  status: 'DRAFT' | 'PUBLISHED' | 'CANCELLED' | 'COMPLETED';
  category: 'CONFERENCE' | 'EXHIBITION' | 'CONCERT' | 'WORKSHOP';
  max_attendees?: number;
  cover_image?: string;
  created_at?: string;
  updated_at?: string;
}
