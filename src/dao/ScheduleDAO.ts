import db from '../config/database';
import { Schedule } from '../models/Schedule';

export class ScheduleDAO {
  static findAll(): Promise<Schedule[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM Schedule ORDER BY start_time ASC', [], (err: Error | null, rows: any[]) => {
        if (err) reject(err);
        else resolve(rows as Schedule[]);
      });
    });
  }

  static findById(id: number): Promise<Schedule | undefined> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM Schedule WHERE id = ?', [id], (err: Error | null, row: any) => {
        if (err) reject(err);
        else resolve(row as Schedule | undefined);
      });
    });
  }

  static findByEventId(eventId: number): Promise<Schedule[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM Schedule WHERE event_id = ? ORDER BY start_time ASC', [eventId], (err: Error | null, rows: any[]) => {
        if (err) reject(err);
        else resolve(rows as Schedule[]);
      });
    });
  }

  static create(schedule: Schedule): Promise<Schedule> {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO Schedule (event_id, title, speaker, start_time, end_time, location) VALUES (?, ?, ?, ?, ?, ?)',
        [schedule.event_id, schedule.title, schedule.speaker, schedule.start_time, schedule.end_time, schedule.location],
        function (this: any, err: Error | null) {
          if (err) reject(err);
          else resolve({ ...schedule, id: this.lastID });
        }
      );
    });
  }

  static update(id: number, schedule: Partial<Schedule>): Promise<void> {
    const fields: string[] = [];
    const values: any[] = [];
    if (schedule.title !== undefined) { fields.push('title = ?'); values.push(schedule.title); }
    if (schedule.speaker !== undefined) { fields.push('speaker = ?'); values.push(schedule.speaker); }
    if (schedule.start_time !== undefined) { fields.push('start_time = ?'); values.push(schedule.start_time); }
    if (schedule.end_time !== undefined) { fields.push('end_time = ?'); values.push(schedule.end_time); }
    if (schedule.location !== undefined) { fields.push('location = ?'); values.push(schedule.location); }
    if (fields.length === 0) return Promise.resolve();
    values.push(id);
    return new Promise((resolve, reject) => {
      db.run(`UPDATE Schedule SET ${fields.join(', ')} WHERE id = ?`, values, (err: Error | null) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static delete(id: number): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM Schedule WHERE id = ?', [id], (err: Error | null) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static count(): Promise<number> {
    return new Promise((resolve, reject) => {
      db.get('SELECT COUNT(*) as count FROM Schedule', [], (err: Error | null, row: any) => {
        if (err) reject(err);
        else resolve(row?.count ?? 0);
      });
    });
  }
}
