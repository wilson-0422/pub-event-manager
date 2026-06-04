import db from '../config/database';
import { Event } from '../models/Event';

export class EventDAO {
  static findAll(): Promise<Event[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM Event ORDER BY created_at DESC', [], (err: Error | null, rows: any[]) => {
        if (err) reject(err);
        else resolve(rows as Event[]);
      });
    });
  }

  static findById(id: number): Promise<Event | undefined> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM Event WHERE id = ?', [id], (err: Error | null, row: any) => {
        if (err) reject(err);
        else resolve(row as Event | undefined);
      });
    });
  }

  static findByOrganizer(organizerId: number): Promise<Event[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM Event WHERE organizer_id = ? ORDER BY created_at DESC', [organizerId], (err: Error | null, rows: any[]) => {
        if (err) reject(err);
        else resolve(rows as Event[]);
      });
    });
  }

  static findByStatus(status: string): Promise<Event[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM Event WHERE status = ? ORDER BY start_time ASC', [status], (err: Error | null, rows: any[]) => {
        if (err) reject(err);
        else resolve(rows as Event[]);
      });
    });
  }

  static findUpcoming(limit: number = 5): Promise<Event[]> {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM Event WHERE start_time > datetime("now") AND status != "CANCELLED" ORDER BY start_time ASC LIMIT ?',
        [limit],
        (err: Error | null, rows: any[]) => {
          if (err) reject(err);
          else resolve(rows as Event[]);
        }
      );
    });
  }

  static create(event: Event): Promise<Event> {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO Event (title, description, venue_id, organizer_id, start_time, end_time, status, category, max_attendees, cover_image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [event.title, event.description, event.venue_id, event.organizer_id, event.start_time, event.end_time, event.status, event.category, event.max_attendees, event.cover_image],
        function (this: any, err: Error | null) {
          if (err) reject(err);
          else resolve({ ...event, id: this.lastID });
        }
      );
    });
  }

  static update(id: number, event: Partial<Event>): Promise<void> {
    const fields: string[] = [];
    const values: any[] = [];
    if (event.title !== undefined) { fields.push('title = ?'); values.push(event.title); }
    if (event.description !== undefined) { fields.push('description = ?'); values.push(event.description); }
    if (event.venue_id !== undefined) { fields.push('venue_id = ?'); values.push(event.venue_id); }
    if (event.organizer_id !== undefined) { fields.push('organizer_id = ?'); values.push(event.organizer_id); }
    if (event.start_time !== undefined) { fields.push('start_time = ?'); values.push(event.start_time); }
    if (event.end_time !== undefined) { fields.push('end_time = ?'); values.push(event.end_time); }
    if (event.status !== undefined) { fields.push('status = ?'); values.push(event.status); }
    if (event.category !== undefined) { fields.push('category = ?'); values.push(event.category); }
    if (event.max_attendees !== undefined) { fields.push('max_attendees = ?'); values.push(event.max_attendees); }
    if (event.cover_image !== undefined) { fields.push('cover_image = ?'); values.push(event.cover_image); }
    fields.push("updated_at = datetime('now')");
    values.push(id);
    return new Promise((resolve, reject) => {
      db.run(`UPDATE Event SET ${fields.join(', ')} WHERE id = ?`, values, (err: Error | null) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static delete(id: number): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM Event WHERE id = ?', [id], (err: Error | null) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static count(): Promise<number> {
    return new Promise((resolve, reject) => {
      db.get('SELECT COUNT(*) as count FROM Event', [], (err: Error | null, row: any) => {
        if (err) reject(err);
        else resolve(row?.count ?? 0);
      });
    });
  }

  static countByStatus(status: string): Promise<number> {
    return new Promise((resolve, reject) => {
      db.get('SELECT COUNT(*) as count FROM Event WHERE status = ?', [status], (err: Error | null, row: any) => {
        if (err) reject(err);
        else resolve(row?.count ?? 0);
      });
    });
  }
}
