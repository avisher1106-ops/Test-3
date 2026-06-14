import express, { Request, Response } from 'express';
import bodyParser from 'body-parser';
import './db';
import groupsRouter from './Routes/groups';
import meetingsRouter from './Routes/meetings';

const app = express();
app.use(bodyParser.json());
const port = 3000;

app.use('/groups', groupsRouter);
app.use('/meetings', meetingsRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
