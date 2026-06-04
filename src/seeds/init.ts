import bcrypt from 'bcryptjs';
import db from '../config/database';
import { UserDAO } from '../dao/UserDAO';
import { VenueDAO } from '../dao/VenueDAO';
import { EventDAO } from '../dao/EventDAO';
import { TicketDAO } from '../dao/TicketDAO';
import { RegistrationDAO } from '../dao/RegistrationDAO';
import { ScheduleDAO } from '../dao/ScheduleDAO';

const SALT_ROUNDS = 10;

let seeded = false;

export async function initSeedData(): Promise<void> {
  if (seeded) return;

  const userCount = await UserDAO.count();
  if (userCount > 0) {
    seeded = true;
    return;
  }

  console.log('Initializing seed data...');

  const adminPassword = await bcrypt.hash('admin123', SALT_ROUNDS);
  const organizerPassword = await bcrypt.hash('organizer123', SALT_ROUNDS);
  const attendeePassword = await bcrypt.hash('attendee123', SALT_ROUNDS);

  await UserDAO.create({ username: 'admin', email: 'admin@example.com', password: adminPassword, role: 'ADMIN' });
  await UserDAO.create({ username: 'organizer', email: 'organizer@example.com', password: organizerPassword, role: 'ORGANIZER' });
  await UserDAO.create({ username: 'attendee', email: 'attendee@example.com', password: attendeePassword, role: 'ATTENDEE' });

  await VenueDAO.create({ name: '国家会议中心', address: '北京市朝阳区天辰东路7号', capacity: 5000, facilities: '投影仪,音响系统,WiFi,同声传译', contact_phone: '010-84371234' });
  await VenueDAO.create({ name: '上海展览中心', address: '上海市静安区延安中路1000号', capacity: 8000, facilities: '展览大厅,会议室,停车场,餐饮区', contact_phone: '021-62471234' });
  await VenueDAO.create({ name: '深圳音乐厅', address: '深圳市福田区福中一路2016号', capacity: 1800, facilities: '专业音响,灯光系统,钢琴,休息室', contact_phone: '0755-82841234' });
  await VenueDAO.create({ name: '杭州国际博览中心', address: '杭州市萧山区奔竞大道353号', capacity: 6000, facilities: '多功能厅,展厅,会议中心,商务中心', contact_phone: '0571-82901234' });

  await EventDAO.create({ title: '2024全球人工智能大会', description: '探讨人工智能前沿技术与产业应用', venue_id: 1, organizer_id: 2, start_time: '2024-07-15 09:00:00', end_time: '2024-07-17 18:00:00', status: 'PUBLISHED', category: 'CONFERENCE', max_attendees: 3000, cover_image: '/images/ai-conf.jpg' });
  await EventDAO.create({ title: '国际创新科技展览', description: '展示全球最新科技创新成果', venue_id: 2, organizer_id: 2, start_time: '2024-08-20 09:00:00', end_time: '2024-08-23 17:00:00', status: 'PUBLISHED', category: 'EXHIBITION', max_attendees: 5000, cover_image: '/images/tech-expo.jpg' });
  await EventDAO.create({ title: '新年交响音乐会', description: '著名指挥家领衔演奏经典交响乐', venue_id: 3, organizer_id: 2, start_time: '2024-12-31 19:30:00', end_time: '2025-01-01 00:30:00', status: 'PUBLISHED', category: 'CONCERT', max_attendees: 1500, cover_image: '/images/symphony.jpg' });
  await EventDAO.create({ title: '前端开发工作坊', description: '深入React与TypeScript实战', venue_id: 4, organizer_id: 2, start_time: '2024-09-10 09:00:00', end_time: '2024-09-10 17:00:00', status: 'PUBLISHED', category: 'WORKSHOP', max_attendees: 200, cover_image: '/images/frontend-ws.jpg' });
  await EventDAO.create({ title: '数据科学峰会', description: '数据驱动的商业决策与技术创新', venue_id: 1, organizer_id: 2, start_time: '2024-10-05 09:00:00', end_time: '2024-10-06 18:00:00', status: 'DRAFT', category: 'CONFERENCE', max_attendees: 2000, cover_image: '/images/data-summit.jpg' });
  await EventDAO.create({ title: '数字艺术展', description: '数字媒体与交互艺术作品展', venue_id: 2, organizer_id: 2, start_time: '2024-11-01 10:00:00', end_time: '2024-11-15 18:00:00', status: 'PUBLISHED', category: 'EXHIBITION', max_attendees: 4000, cover_image: '/images/digital-art.jpg' });

  await TicketDAO.create({ event_id: 1, type: 'FREE', price: 0, quantity: 500, remaining: 480 });
  await TicketDAO.create({ event_id: 1, type: 'STANDARD', price: 299, quantity: 2000, remaining: 1850 });
  await TicketDAO.create({ event_id: 1, type: 'VIP', price: 999, quantity: 200, remaining: 180 });

  await TicketDAO.create({ event_id: 2, type: 'STANDARD', price: 199, quantity: 3000, remaining: 2800 });
  await TicketDAO.create({ event_id: 2, type: 'VIP', price: 599, quantity: 500, remaining: 450 });

  await TicketDAO.create({ event_id: 3, type: 'STANDARD', price: 380, quantity: 1000, remaining: 950 });
  await TicketDAO.create({ event_id: 3, type: 'VIP', price: 880, quantity: 300, remaining: 280 });

  await TicketDAO.create({ event_id: 4, type: 'FREE', price: 0, quantity: 50, remaining: 45 });
  await TicketDAO.create({ event_id: 4, type: 'STANDARD', price: 99, quantity: 100, remaining: 90 });

  await TicketDAO.create({ event_id: 5, type: 'STANDARD', price: 399, quantity: 1500, remaining: 1500 });
  await TicketDAO.create({ event_id: 5, type: 'VIP', price: 1299, quantity: 100, remaining: 100 });

  await TicketDAO.create({ event_id: 6, type: 'FREE', price: 0, quantity: 1000, remaining: 980 });
  await TicketDAO.create({ event_id: 6, type: 'STANDARD', price: 128, quantity: 2000, remaining: 1900 });

  await RegistrationDAO.create({ event_id: 1, user_id: 3, ticket_id: 1, status: 'REGISTERED' });
  await RegistrationDAO.create({ event_id: 1, user_id: 3, ticket_id: 2, status: 'ATTENDED' });
  await RegistrationDAO.create({ event_id: 2, user_id: 3, ticket_id: 4, status: 'REGISTERED' });
  await RegistrationDAO.create({ event_id: 3, user_id: 3, ticket_id: 7, status: 'REGISTERED' });
  await RegistrationDAO.create({ event_id: 4, user_id: 3, ticket_id: 9, status: 'CANCELLED' });

  await ScheduleDAO.create({ event_id: 1, title: '开幕致辞', speaker: '张教授', start_time: '2024-07-15 09:00:00', end_time: '2024-07-15 09:30:00', location: '主会场A' });
  await ScheduleDAO.create({ event_id: 1, title: '大模型技术前沿', speaker: '李博士', start_time: '2024-07-15 10:00:00', end_time: '2024-07-15 11:30:00', location: '主会场A' });
  await ScheduleDAO.create({ event_id: 1, title: 'AI伦理与治理', speaker: '王研究员', start_time: '2024-07-15 14:00:00', end_time: '2024-07-15 15:30:00', location: '分会场B' });

  await ScheduleDAO.create({ event_id: 2, title: '展览开幕仪式', speaker: '陈主任', start_time: '2024-08-20 09:00:00', end_time: '2024-08-20 09:30:00', location: '展览大厅' });
  await ScheduleDAO.create({ event_id: 2, title: '智能制造展区导览', speaker: '刘工程师', start_time: '2024-08-20 10:00:00', end_time: '2024-08-20 12:00:00', location: 'A展区' });

  await ScheduleDAO.create({ event_id: 3, title: '上半场：贝多芬交响曲', speaker: '马指挥', start_time: '2024-12-31 19:30:00', end_time: '2024-12-31 21:00:00', location: '主厅' });
  await ScheduleDAO.create({ event_id: 3, title: '下半场：施特劳斯圆舞曲', speaker: '马指挥', start_time: '2024-12-31 21:30:00', end_time: '2025-01-01 00:00:00', location: '主厅' });

  await ScheduleDAO.create({ event_id: 4, title: 'React 18新特性', speaker: '赵讲师', start_time: '2024-09-10 09:00:00', end_time: '2024-09-10 12:00:00', location: '培训室1' });
  await ScheduleDAO.create({ event_id: 4, title: 'TypeScript高级类型', speaker: '孙讲师', start_time: '2024-09-10 14:00:00', end_time: '2024-09-10 17:00:00', location: '培训室1' });

  await ScheduleDAO.create({ event_id: 5, title: '数据治理最佳实践', speaker: '周总监', start_time: '2024-10-05 09:00:00', end_time: '2024-10-05 10:30:00', location: '主会场' });
  await ScheduleDAO.create({ event_id: 5, title: '机器学习工程化', speaker: '吴博士', start_time: '2024-10-05 11:00:00', end_time: '2024-10-05 12:30:00', location: '主会场' });

  await ScheduleDAO.create({ event_id: 6, title: '数字水墨艺术展', speaker: '郑艺术家', start_time: '2024-11-01 10:00:00', end_time: '2024-11-01 12:00:00', location: '创意展厅' });
  await ScheduleDAO.create({ event_id: 6, title: '交互装置体验', speaker: '冯设计师', start_time: '2024-11-01 14:00:00', end_time: '2024-11-01 16:00:00', location: '体验区' });

  seeded = true;
  console.log('Seed data initialized successfully.');
}
