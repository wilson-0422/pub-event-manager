import { Request, Response } from 'express';
import { TicketService } from '../services/TicketService';
import { EventService } from '../services/EventService';

export class TicketController {
  static async list(req: Request, res: Response) {
    try {
      const tickets = await TicketService.getAllTickets();
      res.render('ticket/list', { title: '票务列表', tickets });
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }

  static async showCreate(req: Request, res: Response) {
    try {
      const events = await EventService.getAllEvents();
      res.render('ticket/create', { title: '创建票务', events, error: null });
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const { event_id, type, price, quantity } = req.body;
      const ticket = await TicketService.createTicket({
        event_id: parseInt(event_id, 10),
        type,
        price: parseFloat(price),
        quantity: parseInt(quantity, 10),
        remaining: parseInt(quantity, 10)
      });
      res.redirect('/tickets');
    } catch (err: any) {
      const events = await EventService.getAllEvents();
      res.render('ticket/create', { title: '创建票务', events, error: err.message });
    }
  }
}
