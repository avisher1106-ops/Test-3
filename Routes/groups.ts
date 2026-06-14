import { Router, Request, Response } from 'express';
import db from '../db';

const groupsRouter = Router();

groupsRouter.get('/', async (req: Request, res: Response) => {
    try {
        const [groups] = await db.query('SELECT team_id AS id, team_name AS name FROM DevelopmentTeams');
        res.json(groups);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch groups' });
    }
});

export default groupsRouter;
