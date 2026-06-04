import { Request, Response } from 'express';
import { VenueService } from '../services/VenueService';

export class VenueController {
  static async list(req: Request, res: Response) {
    try {
      const venues = await VenueService.getAllVenues();
      res.render('venue/list', { title: '场地列表', venues });
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }

  static async detail(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      const venue = await VenueService.getVenueById(id);
      if (!venue) {
        return res.status(404).render('error', { message: '场地不存在', error: {} });
      }
      res.render('venue/detail', { title: venue.name, venue });
    } catch (err: any) {
      res.status(500).render('error', { message: err.message, error: err });
    }
  }

  static showCreate(req: Request, res: Response) {
    res.render('venue/create', { title: '创建场地', error: null });
  }

  static async create(req: Request, res: Response) {
    try {
      const { name, address, capacity, facilities, contact_phone } = req.body;
      const venue = await VenueService.createVenue({
        name,
        address,
        capacity: parseInt(capacity, 10),
        facilities,
        contact_phone
      });
      res.redirect(`/venues/${venue.id}`);
    } catch (err: any) {
      res.render('venue/create', { title: '创建场地', error: err.message });
    }
  }
}
