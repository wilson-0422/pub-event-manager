import db from '../config/database';
import { Ticket } from '../models/Ticket';

export class TicketDAO {
  static findAll(): Promise<Ticket[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM Ticket ORDER BY created_at DESC', [], (err: Error | null, rows: any[]) => {
        if (err) reject(err);
        else resolve(rows as Ticket[]);
      });
    });
  }

  static findById(id: number): Promise<Ticket | undefined> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM Ticket WHERE id = ?', [id], (err: Error | null, row: any) => {
        if (err) reject(err);
        else resolve(row as Ticket | undefined);
      });
    });
  }

  static findByEventId(eventId: number): Promise<Ticket[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM Ticket WHERE event_id = ? ORDER BY price ASC', [eventId], (err: Error | null, rows: any[]) => {
        if (err) reject(err);
        else resolve(rows as Ticket[]);
      });
    });
  }

  static create(ticket: Ticket): Promise<Ticket> {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO Ticket (event_id, type, price, quantity, remaining) VALUES (?, ?, ?, ?, ?)',
        [ticket.event_id, ticket.type, ticket.price, ticket.quantity, ticket.remaining],
        function (this: any, err: Error | null) {
          if (err) reject(err);
          else resolve({ ...ticket, id: this.lastID });
        }
      );
    });
  }

  static update(id: number, ticket: Partial<Ticket>): Promise<void> {
    const fields: string[] = [];
    const values: any[] = [];
    if (ticket.type !== undefined) { fields.push('type = ?'); values.push(ticket.type); }
    if (ticket.price !== undefined) { fields.push('price = ?'); values.push(ticket.price); }
    if (ticket.quantity !== undefined) { fields.push('quantity = ?'); values.push(ticket.quantity); }
    if (ticket.remaining !== undefined) { fields.push('remaining = ?'); values.push(ticket.remaining); }
    if (fields.length === 0) return Promise.resolve();
    values.push(id);
    return new Promise((resolve, reject) => {
      db.run(`UPDATE Ticket SET ${fields.join(', ')} WHERE id = ?`, values, (err: Error | null) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static decrementRemaining(id: number): Promise<boolean> {
    return new Promise((resolve, reject) => {
      db.run(
        'UPDATE Ticket SET remaining = remaining - 1 WHERE id = ? AND remaining > 0',
        [id],
        function (this: any, err: Error | null) {
          if (err) reject(err);
          else resolve(this.changes > 0);
        }
      );
    });
  }

  static delete(id: number): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM Ticket WHERE id = ?', [id], (err: Error | null) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static count(): Promise<number> {
    return new Promise((resolve, reject) => {
      db.get('SELECT COUNT(*) as count FROM Ticket', [], (err: Error | null, row: any) => {
        if (err) reject(err);
        else resolve(row?.count ?? 0);
      });
    });
  }
}
