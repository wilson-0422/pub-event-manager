import { VenueDAO } from '../dao/VenueDAO';
import { Venue } from '../models/Venue';

export class VenueService {
  static async getAllVenues(): Promise<Venue[]> {
    return VenueDAO.findAll();
  }

  static async getVenueById(id: number): Promise<Venue | undefined> {
    return VenueDAO.findById(id);
  }

  static async createVenue(venue: Venue): Promise<Venue> {
    return VenueDAO.create(venue);
  }

  static async updateVenue(id: number, venue: Partial<Venue>): Promise<void> {
    const existing = await VenueDAO.findById(id);
    if (!existing) {
      throw new Error('场地不存在');
    }
    return VenueDAO.update(id, venue);
  }

  static async deleteVenue(id: number): Promise<void> {
    const existing = await VenueDAO.findById(id);
    if (!existing) {
      throw new Error('场地不存在');
    }
    return VenueDAO.delete(id);
  }

  static async getVenueCount(): Promise<number> {
    return VenueDAO.count();
  }
}
