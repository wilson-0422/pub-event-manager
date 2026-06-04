import db from '../config/database';
import { RegistrationDAO } from '../dao/RegistrationDAO';
import { TicketDAO } from '../dao/TicketDAO';
import { Registration } from '../models/Registration';

export class RegistrationService {
  static async getAllRegistrations(): Promise<Registration[]> {
    return RegistrationDAO.findAll();
  }

  static async getRegistrationById(id: number): Promise<Registration | undefined> {
    return RegistrationDAO.findById(id);
  }

  static async getRegistrationsByEventId(eventId: number): Promise<Registration[]> {
    return RegistrationDAO.findByEventId(eventId);
  }

  static async getRegistrationsByUserId(userId: number): Promise<Registration[]> {
    return RegistrationDAO.findByUserId(userId);
  }

  static async createRegistration(registration: Registration): Promise<Registration> {
    return new Promise((resolve, reject) => {
      db.serialize(() => {
        db.run('BEGIN TRANSACTION');

        TicketDAO.findById(registration.ticket_id)
          .then((ticket) => {
            if (!ticket) {
              db.run('ROLLBACK');
              reject(new Error('票务不存在'));
              return;
            }
            if (ticket.remaining <= 0) {
              db.run('ROLLBACK');
              reject(new Error('票已售罄'));
              return;
            }

            TicketDAO.decrementRemaining(registration.ticket_id)
              .then((success) => {
                if (!success) {
                  db.run('ROLLBACK');
                  reject(new Error('抢票失败，请重试'));
                  return;
                }

                RegistrationDAO.create(registration)
                  .then((newReg) => {
                    db.run('COMMIT');
                    resolve(newReg);
                  })
                  .catch((err) => {
                    db.run('ROLLBACK');
                    reject(err);
                  });
              })
              .catch((err) => {
                db.run('ROLLBACK');
                reject(err);
              });
          })
          .catch((err) => {
            db.run('ROLLBACK');
            reject(err);
          });
      });
    });
  }

  static async cancelRegistration(id: number): Promise<void> {
    const registration = await RegistrationDAO.findById(id);
    if (!registration) {
      throw new Error('报名记录不存在');
    }
    await RegistrationDAO.updateStatus(id, 'CANCELLED');
    const ticket = await TicketDAO.findById(registration.ticket_id);
    if (ticket) {
      await TicketDAO.update(ticket.id!, { remaining: ticket.remaining + 1 });
    }
  }

  static async markAttended(id: number): Promise<void> {
    const registration = await RegistrationDAO.findById(id);
    if (!registration) {
      throw new Error('报名记录不存在');
    }
    return RegistrationDAO.updateStatus(id, 'ATTENDED');
  }

  static async getRegistrationCount(): Promise<number> {
    return RegistrationDAO.count();
  }

  static async getRegistrationCountByEvent(eventId: number): Promise<number> {
    return RegistrationDAO.countByEventId(eventId);
  }
}
