import { Request, Response } from 'express';
import { EventService } from '../services/EventService';
import { VenueService } from '../services/VenueService';
import { TicketService } from '../services/TicketService';
import { RegistrationService } from '../services/RegistrationService';
import { ScheduleDAO } from '../dao/ScheduleDAO';
import { UserDAO } from '../dao/UserDAO';

export class DashboardController {
  static async index(req: Request, res: Response) {
    try {
      const eventStats = await EventService.getEventStats();
      const venueCount = await VenueService.getVenueCount();
      const ticketCount = await TicketService.getTicketCount();
      const registrationCount = await RegistrationService.getRegistrationCount();
      const userCount = await UserDAO.count();
      const upcomingEvents = await EventService.getUpcomingEvents(5);

      res.render('dashboard/index', {
        title: '仪表盘',
        stats: {
          events: eventStats,
          venues: venueCount,
          tickets: ticketCount,
          registrations: registrationCount,
          users: userCount
        },
        upcomingEvents
      });
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }

  static async home(req: Request, res: Response) {
    try {
      const upcomingEvents = await EventService.getUpcomingEvents(6);
      const eventStats = await EventService.getEventStats();
      res.render('index', { title: '活动管理系统', upcomingEvents, stats: eventStats });
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }
}
