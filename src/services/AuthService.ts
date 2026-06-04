import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserDAO } from '../dao/UserDAO';
import { User } from '../models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret';
const SALT_ROUNDS = 10;

export class AuthService {
  static async register(username: string, email: string, password: string, role: string = 'ATTENDEE'): Promise<User> {
    const existingUser = await UserDAO.findByUsername(username);
    if (existingUser) {
      throw new Error('用户名已存在');
    }
    const existingEmail = await UserDAO.findByEmail(email);
    if (existingEmail) {
      throw new Error('邮箱已被注册');
    }
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const user: User = { username, email, password: hashedPassword, role: role as User['role'] };
    return UserDAO.create(user);
  }

  static async login(username: string, password: string): Promise<{ token: string; user: User }> {
    const user = await UserDAO.findByUsername(username);
    if (!user) {
      throw new Error('用户名或密码错误');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error('用户名或密码错误');
    }
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    return { token, user };
  }

  static verifyToken(token: string): any {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch {
      return null;
    }
  }

  static async getUserById(id: number): Promise<User | undefined> {
    return UserDAO.findById(id);
  }
}
