import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { EventController } from '../controllers/EventController';
import { VenueController } from '../controllers/VenueController';
import { TicketController } from '../controllers/TicketController';
import { RegistrationController } from '../controllers/RegistrationController';
import { DashboardController } from '../controllers/DashboardController';
import { ScheduleDAO } from '../dao/ScheduleDAO';
import { authMiddleware, optionalAuth } from '../middleware/auth';

const router = Router();

router.get('/', optionalAuth, DashboardController.home);

router.get('/login', AuthController.showLogin);
router.post('/login', AuthController.login);
router.get('/register', AuthController.showRegister);
router.post('/register', AuthController.register);
router.get('/logout', AuthController.logout);

router.get('/dashboard', authMiddleware, DashboardController.index);

router.get('/events', optionalAuth, EventController.list);
router.get('/events/create', authMiddleware, EventController.showCreate);
router.post('/events/create', authMiddleware, EventController.create);
router.get('/events/:id', optionalAuth, EventController.detail);
router.get('/events/:id/edit', authMiddleware, EventController.showEdit);
router.post('/events/:id/edit', authMiddleware, EventController.update);
router.post('/events/:id/delete', authMiddleware, EventController.delete);

router.get('/venues', optionalAuth, VenueController.list);
router.get('/venues/create', authMiddleware, VenueController.showCreate);
router.post('/venues/create', authMiddleware, VenueController.create);
router.get('/venues/:id', optionalAuth, VenueController.detail);

router.get('/tickets', authMiddleware, TicketController.list);
router.get('/tickets/create', authMiddleware, TicketController.showCreate);
router.post('/tickets/create', authMiddleware, TicketController.create);

router.get('/registrations', authMiddleware, RegistrationController.list);
router.post('/registrations', authMiddleware, RegistrationController.register);
router.post('/registrations/:id/cancel', authMiddleware, RegistrationController.cancel);
router.post('/registrations/:id/attend', authMiddleware, RegistrationController.markAttended);

router.get('/schedules', authMiddleware, async (req, res) => {
  try {
    const schedules = await ScheduleDAO.findAll();
    res.render('schedule/list', { title: '日程列表', schedules });
  } catch (err: any) {
    res.status(500).render('error', { message: err.message, error: err });
  }
});

export default router;
