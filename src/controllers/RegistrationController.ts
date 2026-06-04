import { Request, Response } from 'express';
import { RegistrationService } from '../services/RegistrationService';
import { EventService } from '../services/EventService';
import { TicketService } from '../services/TicketService';

export class RegistrationController {
  static async list(req: Request, res: Response) {
    try {
      const registrations = await RegistrationService.getAllRegistrations();
      const enrichedRegistrations = await Promise.all(
        registrations.map(async (reg) => {
          const event = await EventService.getEventById(reg.event_id);
          const ticket = await TicketService.getTicketById(reg.ticket_id);
          return { ...reg, eventName: event?.title || '未知活动', ticketType: ticket?.type || '未知' };
        })
      );
      res.render('registration/list', { title: '报名列表', registrations: enrichedRegistrations });
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }

  static async register(req: Request, res: Response) {
    try {
      const { event_id, ticket_id } = req.body;
      const user = (req as any).user;
      if (!user) {
        return res.redirect('/login');
      }
      await RegistrationService.createRegistration({
        event_id: parseInt(event_id, 10),
        user_id: user.id,
        ticket_id: parseInt(ticket_id, 10),
        status: 'REGISTERED'
      });
      res.redirect('/registrations');
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }

  static async cancel(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      await RegistrationService.cancelRegistration(id);
      res.redirect('/registrations');
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }

  static async markAttended(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      await RegistrationService.markAttended(id);
      res.redirect('/registrations');
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }
}
