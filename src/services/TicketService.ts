import { TicketDAO } from '../dao/TicketDAO';
import { Ticket } from '../models/Ticket';

export class TicketService {
  static async getAllTickets(): Promise<Ticket[]> {
    return TicketDAO.findAll();
  }

  static async getTicketById(id: number): Promise<Ticket | undefined> {
    return TicketDAO.findById(id);
  }

  static async getTicketsByEventId(eventId: number): Promise<Ticket[]> {
    return TicketDAO.findByEventId(eventId);
  }

  static async createTicket(ticket: Ticket): Promise<Ticket> {
    return TicketDAO.create(ticket);
  }

  static async updateTicket(id: number, ticket: Partial<Ticket>): Promise<void> {
    const existing = await TicketDAO.findById(id);
    if (!existing) {
      throw new Error('票务不存在');
    }
    return TicketDAO.update(id, ticket);
  }

  static async deleteTicket(id: number): Promise<void> {
    const existing = await TicketDAO.findById(id);
    if (!existing) {
      throw new Error('票务不存在');
    }
    return TicketDAO.delete(id);
  }

  static async decrementRemaining(id: number): Promise<boolean> {
    return TicketDAO.decrementRemaining(id);
  }

  static async getTicketCount(): Promise<number> {
    return TicketDAO.count();
  }
}
