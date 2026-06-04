import db from '../config/database';
import { User } from '../models/User';

export class UserDAO {
  static findAll(): Promise<User[]> {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM User', [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows as User[]);
      });
    });
  }

  static findById(id: number): Promise<User | undefined> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM User WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row as User | undefined);
      });
    });
  }

  static findByUsername(username: string): Promise<User | undefined> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM User WHERE username = ?', [username], (err, row) => {
        if (err) reject(err);
        else resolve(row as User | undefined);
      });
    });
  }

  static findByEmail(email: string): Promise<User | undefined> {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM User WHERE email = ?', [email], (err, row) => {
        if (err) reject(err);
        else resolve(row as User | undefined);
      });
    });
  }

  static create(user: User): Promise<User> {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO User (username, email, password, role, avatar) VALUES (?, ?, ?, ?, ?)',
        [user.username, user.email, user.password, user.role, user.avatar],
        function (err) {
          if (err) reject(err);
          else resolve({ ...user, id: this.lastID });
        }
      );
    });
  }

  static update(id: number, user: Partial<User>): Promise<void> {
    const fields: string[] = [];
    const values: any[] = [];
    if (user.username !== undefined) { fields.push('username = ?'); values.push(user.username); }
    if (user.email !== undefined) { fields.push('email = ?'); values.push(user.email); }
    if (user.password !== undefined) { fields.push('password = ?'); values.push(user.password); }
    if (user.role !== undefined) { fields.push('role = ?'); values.push(user.role); }
    if (user.avatar !== undefined) { fields.push('avatar = ?'); values.push(user.avatar); }
    if (fields.length === 0) return Promise.resolve();
    values.push(id);
    return new Promise((resolve, reject) => {
      db.run(`UPDATE User SET ${fields.join(', ')} WHERE id = ?`, values, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static delete(id: number): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM User WHERE id = ?', [id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static count(): Promise<number> {
    return new Promise((resolve, reject) => {
      db.get('SELECT COUNT(*) as count FROM User', [], (err, row: any) => {
        if (err) reject(err);
        else resolve(row?.count ?? 0);
      });
    });
  }
}
