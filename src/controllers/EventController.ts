import { Request, Response } from 'express';
import { EventService } from '../services/EventService';
import { VenueService } from '../services/VenueService';
import { TicketService } from '../services/TicketService';
import { ScheduleDAO } from '../dao/ScheduleDAO';

export class EventController {
  static async list(req: Request, res: Response) {
    try {
      const events = await EventService.getAllEvents();
      res.render('event/list', { title: '活动列表', events });
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }

  static async detail(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      const event = await EventService.getEventById(id);
      if (!event) {
        return res.status(404).render('error', { message: '活动不存在', error: {} });
      }
      const venue = event.venue_id ? await VenueService.getVenueById(event.venue_id) : null;
      const tickets = await TicketService.getTicketsByEventId(id);
      const schedules = await ScheduleDAO.findByEventId(id);
      res.render('event/detail', { title: event.title, event, venue, tickets, schedules });
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }

  static async showCreate(req: Request, res: Response) {
    try {
      const venues = await VenueService.getAllVenues();
      res.render('event/create', { title: '创建活动', venues, error: null });
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const { title, description, venue_id, start_time, end_time, status, category, max_attendees, cover_image } = req.body;
      const user = (req as any).user;
      const event = await EventService.createEvent({
        title,
        description,
        venue_id: venue_id ? parseInt(venue_id, 10) : undefined,
        organizer_id: user?.id,
        start_time,
        end_time,
        status: status || 'DRAFT',
        category: category || 'CONFERENCE',
        max_attendees: max_attendees ? parseInt(max_attendees, 10) : undefined,
        cover_image
      });
      res.redirect(`/events/${event.id}`);
    } catch (err: any) {
      const venues = await VenueService.getAllVenues();
      res.render('event/create', { title: '创建活动', venues, error: err.message });
    }
  }

  static async showEdit(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      const event = await EventService.getEventById(id);
      if (!event) {
        return res.status(404).render('error', { message: '活动不存在', error: {} });
      }
      const venues = await VenueService.getAllVenues();
      res.render('event/edit', { title: '编辑活动', event, venues, error: null });
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      const { title, description, venue_id, start_time, end_time, status, category, max_attendees, cover_image } = req.body;
      await EventService.updateEvent(id, {
        title,
        description,
        venue_id: venue_id ? parseInt(venue_id, 10) : undefined,
        start_time,
        end_time,
        status,
        category,
        max_attendees: max_attendees ? parseInt(max_attendees, 10) : undefined,
        cover_image
      });
      res.redirect(`/events/${id}`);
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      await EventService.deleteEvent(id);
      res.redirect('/events');
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }
}
