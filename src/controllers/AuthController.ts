import { Request, Response } from 'express';
import { AuthService } from '../services/AuthService';

export class AuthController {
  static showLogin(req: Request, res: Response) {
    res.render('login', { title: '登录', error: null });
  }

  static async login(req: Request, res: Response) {
    try {
      const { username, password } = req.body;
      if (!username || !password) {
        return res.render('login', { title: '登录', error: '请输入用户名和密码' });
      }
      const { token, user } = await AuthService.login(username, password);
      res.cookie('token', token, { httpOnly: true, maxAge: 86400000 });
      res.redirect('/dashboard');
    } catch (err: any) {
      res.render('login', { title: '登录', error: err.message });
    }
  }

  static showRegister(req: Request, res: Response) {
    res.render('login', { title: '注册', error: null });
  }

  static async register(req: Request, res: Response) {
    try {
      const { username, email, password, confirmPassword } = req.body;
      if (!username || !email || !password) {
        return res.render('login', { title: '注册', error: '请填写所有必填字段' });
      }
      if (password !== confirmPassword) {
        return res.render('login', { title: '注册', error: '两次密码输入不一致' });
      }
      await AuthService.register(username, email, password);
      res.redirect('/login');
    } catch (err: any) {
      res.render('login', { title: '注册', error: err.message });
    }
  }

  static logout(req: Request, res: Response) {
    res.clearCookie('token');
    res.redirect('/login');
  }
}
