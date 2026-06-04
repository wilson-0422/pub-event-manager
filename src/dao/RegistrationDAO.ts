import db from '../config/database';
import { Registration } from '../models/Registration';

export class RegistrationDAO {
  static findAll(): Promise<Registration[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM Registration ORDER BY registered_at DESC', [], (err: Error | null, rows: any[]) => {
        if (err) reject(err);
        else resolve(rows as Registration[]);
      });
    });
  }

  static findById(id: number): Promise<Registration | undefined> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM Registration WHERE id = ?', [id], (err: Error | null, row: any) => {
        if (err) reject(err);
        else resolve(row as Registration | undefined);
      });
    });
  }

  static findByEventId(eventId: number): Promise<Registration[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM Registration WHERE event_id = ? ORDER BY registered_at DESC', [eventId], (err: Error | null, rows: any[]) => {
        if (err) reject(err);
        else resolve(rows as Registration[]);
      });
    });
  }

  static findByUserId(userId: number): Promise<Registration[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM Registration WHERE user_id = ? ORDER BY registered_at DESC', [userId], (err: Error | null, rows: any[]) => {
        if (err) reject(err);
        else resolve(rows as Registration[]);
      });
    });
  }

  static create(registration: Registration): Promise<Registration> {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO Registration (event_id, user_id, ticket_id, status) VALUES (?, ?, ?, ?)',
        [registration.event_id, registration.user_id, registration.ticket_id, registration.status],
        function (this: any, err: Error | null) {
          if (err) reject(err);
          else resolve({ ...registration, id: this.lastID });
        }
      );
    });
  }

  static updateStatus(id: number, status: string): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run('UPDATE Registration SET status = ? WHERE id = ?', [status, id], (err: Error | null) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static delete(id: number): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM Registration WHERE id = ?', [id], (err: Error | null) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static count(): Promise<number> {
    return new Promise((resolve, reject) => {
      db.get('SELECT COUNT(*) as count FROM Registration', [], (err: Error | null, row: any) => {
        if (err) reject(err);
        else resolve(row?.count ?? 0);
      });
    });
  }

  static countByEventId(eventId: number): Promise<number> {
    return new Promise((resolve, reject) => {
      db.get('SELECT COUNT(*) as count FROM Registration WHERE event_id = ? AND status != "CANCELLED"', [eventId], (err: Error | null, row: any) => {
        if (err) reject(err);
        else resolve(row?.count ?? 0);
      });
    });
  }
}
