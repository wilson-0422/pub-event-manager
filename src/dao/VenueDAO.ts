import db from '../config/database';
import { Venue } from '../models/Venue';

export class VenueDAO {
  static findAll(): Promise<Venue[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM Venue ORDER BY created_at DESC', [], (err: Error | null, rows: any[]) => {
        if (err) reject(err);
        else resolve(rows as Venue[]);
      });
    });
  }

  static findById(id: number): Promise<Venue | undefined> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM Venue WHERE id = ?', [id], (err: Error | null, row: any) => {
        if (err) reject(err);
        else resolve(row as Venue | undefined);
      });
    });
  }

  static create(venue: Venue): Promise<Venue> {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO Venue (name, address, capacity, facilities, contact_phone) VALUES (?, ?, ?, ?, ?)',
        [venue.name, venue.address, venue.capacity, venue.facilities, venue.contact_phone],
        function (this: any, err: Error | null) {
          if (err) reject(err);
          else resolve({ ...venue, id: this.lastID });
        }
      );
    });
  }

  static update(id: number, venue: Partial<Venue>): Promise<void> {
    const fields: string[] = [];
    const values: any[] = [];
    if (venue.name !== undefined) { fields.push('name = ?'); values.push(venue.name); }
    if (venue.address !== undefined) { fields.push('address = ?'); values.push(venue.address); }
    if (venue.capacity !== undefined) { fields.push('capacity = ?'); values.push(venue.capacity); }
    if (venue.facilities !== undefined) { fields.push('facilities = ?'); values.push(venue.facilities); }
    if (venue.contact_phone !== undefined) { fields.push('contact_phone = ?'); values.push(venue.contact_phone); }
    if (fields.length === 0) return Promise.resolve();
    values.push(id);
    return new Promise((resolve, reject) => {
      db.run(`UPDATE Venue SET ${fields.join(', ')} WHERE id = ?`, values, (err: Error | null) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static delete(id: number): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM Venue WHERE id = ?', [id], (err: Error | null) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static count(): Promise<number> {
    return new Promise((resolve, reject) => {
      db.get('SELECT COUNT(*) as count FROM Venue', [], (err: Error | null, row: any) => {
        if (err) reject(err);
        else resolve(row?.count ?? 0);
      });
    });
  }
}
