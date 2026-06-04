# pub-event-manager 活动管理系统

## 项目简介

pub-event-manager 是一个基于 TypeScript + Express + SQLite + EJS 的全栈活动管理系统，用于高效管理会议、展览、演出、工作坊等各类活动。系统提供完整的活动生命周期管理，从创建、发布到报名、签到，覆盖活动运营的核心流程。

## 适用场景

- 企业内部会议与培训管理
- 行业峰会与技术大会组织
- 展览与展销会管理
- 演出与音乐会票务管理
- 社区活动与工作坊报名管理
- 多场地活动协调管理

## 核心功能

- **仪表盘**: 活动统计概览、即将开始的活动列表
- **活动管理**: 活动的创建、编辑、删除、状态流转（草稿/发布/取消/完成）
- **场地管理**: 场地信息维护，包含容量、设施、联系方式
- **票务管理**: 支持免费票、标准票、VIP票，库存自动扣减
- **报名管理**: 用户报名、取消报名、签到，事务性库存控制
- **日程管理**: 活动日程安排，演讲者信息管理
- **用户认证**: JWT 认证，支持管理员/组织者/参与者三种角色

## 技术栈

| 技术 | 说明 |
|------|------|
| TypeScript | 类型安全的开发语言 |
| Express | Web 应用框架 |
| SQLite3 | 轻量级嵌入式数据库 |
| EJS | 服务端模板引擎 |
| JWT | 用户认证方案 |
| bcryptjs | 密码加密 |

## 目录结构

```
repo/
├── package.json
├── tsconfig.json
├── .env
├── src/
│   ├── server.ts              # 应用入口
│   ├── config/
│   │   └── database.ts        # 数据库配置与表初始化
│   ├── models/                # 数据模型定义
│   │   ├── User.ts
│   │   ├── Event.ts
│   │   ├── Venue.ts
│   │   ├── Ticket.ts
│   │   ├── Registration.ts
│   │   ├── Schedule.ts
│   │   └── index.ts
│   ├── dao/                   # 数据访问层
│   │   ├── UserDAO.ts
│   │   ├── EventDAO.ts
│   │   ├── VenueDAO.ts
│   │   ├── TicketDAO.ts
│   │   ├── RegistrationDAO.ts
│   │   ├── ScheduleDAO.ts
│   │   └── index.ts
│   ├── services/              # 业务逻辑层
│   │   ├── AuthService.ts
│   │   ├── EventService.ts
│   │   ├── VenueService.ts
│   │   ├── TicketService.ts
│   │   ├── RegistrationService.ts
│   │   └── index.ts
│   ├── controllers/           # 控制器层
│   │   ├── AuthController.ts
│   │   ├── EventController.ts
│   │   ├── VenueController.ts
│   │   ├── TicketController.ts
│   │   ├── RegistrationController.ts
│   │   ├── DashboardController.ts
│   │   └── index.ts
│   ├── middleware/
│   │   ├── auth.ts            # JWT 认证中间件
│   │   └── index.ts
│   ├── routes/
│   │   └── index.ts           # 路由注册
│   └── seeds/
│       └── init.ts            # 种子数据初始化
├── views/                     # EJS 模板
│   ├── layouts/
│   ├── event/
│   ├── venue/
│   ├── ticket/
│   ├── registration/
│   ├── schedule/
│   ├── dashboard/
│   ├── index.ejs
│   ├── login.ejs
│   └── error.ejs
├── public/
│   └── css/
│       └── style.css
└── patch/
```

## Docker 启动方式

```bash
# 构建镜像
docker build -t pub-event-manager .

# 运行容器（不启用 SSH）
docker run -d -p 8080:8080 --name event-manager pub-event-manager

# 运行容器（启用 SSH，可选）
docker run -d -p 8080:8080 -p 2222:22 -e ENABLE_SSH=true --name event-manager pub-event-manager
```

访问 http://localhost:8080 即可使用系统。

## 本地启动方式

```bash
cd repo

# 安装依赖
npm install

# 编译 TypeScript
npm run build

# 启动服务
npm start

# 或开发模式
npm run dev
```

## 默认账号

| 角色 | 用户名 | 密码 |
|------|--------|------|
| 管理员 | admin | admin123 |
| 组织者 | organizer | organizer123 |
| 参与者 | attendee | attendee123 |

## 可扩展方向

1. **文件上传**: 集成 OSS/S3 实现活动封面图片上传
2. **邮件通知**: 活动发布、报名确认等邮件推送
3. **支付集成**: 对接微信支付/支付宝，实现在线购票
4. **数据导出**: 支持报名数据、统计数据导出为 Excel/CSV
5. **API 接口**: 提供 RESTful API，支持移动端对接
6. **实时通知**: WebSocket 实现活动状态变更实时推送
7. **权限细化**: RBAC 权限模型，支持更细粒度的访问控制
8. **国际化**: 多语言支持，适配国际化场景
9. **搜索优化**: 全文搜索、标签筛选、智能推荐
10. **监控告警**: 系统运行监控、票务售罄告警
