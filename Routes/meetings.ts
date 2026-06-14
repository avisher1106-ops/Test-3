import { Router, Request, Response } from 'express';
import db from '../db';

const meetingsRouter = Router();

const SELECT = `
  SELECT meeting_id AS id, team_id AS group_id, title,
         start_datetime AS start_time, end_datetime AS end_time,
         description AS notes, meeting_room AS location
  FROM Meetings
`;

meetingsRouter.get('/group/:groupId', async (req: Request, res: Response) => {
    try {
        const [meetings] = await db.query(`${SELECT} WHERE team_id = ?`, [req.params.groupId]);
        res.json(meetings);
    } catch {
        res.status(500).json({ error: 'Failed to fetch meetings' });
    }
});

meetingsRouter.get('/:id', async (req: Request, res: Response) => {
    try {
        const [rows]: any = await db.query(`${SELECT} WHERE meeting_id = ?`, [req.params.id]);
        if (rows.length === 0) { res.status(404).json({ error: 'Meeting not found' }); return; }
        res.json(rows[0]);
    } catch {
        res.status(500).json({ error: 'Failed to fetch meeting' });
    }
});

meetingsRouter.post('/', async (req: Request, res: Response) => {
    try {
        const { group_id, title, start_time, end_time, notes, location } = req.body;
        const [result]: any = await db.query(
            'INSERT INTO Meetings (team_id, title, start_datetime, end_datetime, description, meeting_room) VALUES (?, ?, ?, ?, ?, ?)',
            [group_id, title, start_time, end_time, notes, location]
        );
        res.status(201).json({ id: result.insertId, message: 'Meeting created' });
    } catch {
        res.status(500).json({ error: 'Failed to create meeting' });
    }
});

meetingsRouter.put('/:id', async (req: Request, res: Response) => {
    try {
        const { group_id, title, start_time, end_time, notes, location } = req.body;
        const [result]: any = await db.query(
            'UPDATE Meetings SET team_id=?, title=?, start_datetime=?, end_datetime=?, description=?, meeting_room=? WHERE meeting_id=?',
            [group_id, title, start_time, end_time, notes, location, req.params.id]
        );
        if (result.affectedRows === 0) { res.status(404).json({ error: 'Meeting not found' }); return; }
        res.json({ message: 'Meeting updated' });
    } catch {
        res.status(500).json({ error: 'Failed to update meeting' });
    }
});

meetingsRouter.delete('/:id', async (req: Request, res: Response) => {
    try {
        const [result]: any = await db.query('DELETE FROM Meetings WHERE meeting_id = ?', [req.params.id]);
        if (result.affectedRows === 0) { res.status(404).json({ error: 'Meeting not found' }); return; }
        res.json({ message: 'Meeting deleted' });
    } catch {
        res.status(500).json({ error: 'Failed to delete meeting' });
    }
});

export default meetingsRouter;
