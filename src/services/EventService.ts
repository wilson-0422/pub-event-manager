import { EventDAO } from '../dao/EventDAO';
import { Event } from '../models/Event';

export class EventService {
  static async getAllEvents(): Promise<Event[]> {
    return EventDAO.findAll();
  }

  static async getEventById(id: number): Promise<Event | undefined> {
    return EventDAO.findById(id);
  }

  static async getUpcomingEvents(limit?: number): Promise<Event[]> {
    return EventDAO.findUpcoming(limit);
  }

  static async getEventsByOrganizer(organizerId: number): Promise<Event[]> {
    return EventDAO.findByOrganizer(organizerId);
  }

  static async createEvent(event: Event): Promise<Event> {
    return EventDAO.create(event);
  }

  static async updateEvent(id: number, event: Partial<Event>): Promise<void> {
    const existing = await EventDAO.findById(id);
    if (!existing) {
      throw new Error('活动不存在');
    }
    return EventDAO.update(id, event);
  }

  static async deleteEvent(id: number): Promise<void> {
    const existing = await EventDAO.findById(id);
    if (!existing) {
      throw new Error('活动不存在');
    }
    return EventDAO.delete(id);
  }

  static async getEventStats(): Promise<{ total: number; published: number; draft: number; cancelled: number; completed: number }> {
    const total = await EventDAO.count();
    const published = await EventDAO.countByStatus('PUBLISHED');
    const draft = await EventDAO.countByStatus('DRAFT');
    const cancelled = await EventDAO.countByStatus('CANCELLED');
    const completed = await EventDAO.countByStatus('COMPLETED');
    return { total, published, draft, cancelled, completed };
  }
}
