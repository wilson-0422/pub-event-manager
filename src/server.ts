import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import path from 'path';
import './config/database';
import { initSeedData } from './seeds/init';
import routes from './routes';

const app = express();
const PORT = parseInt(process.env.PORT || '8080', 10);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

app.use(express.static(path.join(__dirname, '../public')));

app.use('/', routes);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled error:', err.message);
  res.status(500).render('error', { message: '服务器内部错误', error: err });
});

const start = async () => {
  await initSeedData();
  app.listen(PORT, () => {
    console.log(`Event Manager server running on http://localhost:${PORT}`);
  });
};

start();
