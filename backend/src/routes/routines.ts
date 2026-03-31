import { Router, Request, Response } from 'express';
import { RoutineCell } from '../models/Routine.js';

const router = Router();

// GET all routine cells
router.get('/', async (req: Request, res: Response) => {
  try {
    const cells = await RoutineCell.find();
    res.json(cells);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch routine' });
  }
});

// GET routine cells by day
router.get('/day/:day', async (req: Request, res: Response) => {
  try {
    const cells = await RoutineCell.find({ day: req.params.day }).sort({ time: 1 });
    res.json(cells);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch routine for day' });
  }
});

// GET single routine cell
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const cell = await RoutineCell.findById(req.params.id);
    if (!cell) {
      return res.status(404).json({ error: 'Routine cell not found' });
    }
    res.json(cell);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch routine cell' });
  }
});

// POST or update routine cell (upsert by time+day)
router.post('/', async (req: Request, res: Response) => {
  try {
    const { time, day, activity } = req.body;
    const cell = await RoutineCell.findOneAndUpdate(
      { time, day },
      { time, day, activity },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(201).json(cell);
  } catch (error) {
    res.status(400).json({ error: 'Failed to save routine cell' });
  }
});

// PUT update routine cell
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const cell = await RoutineCell.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!cell) {
      return res.status(404).json({ error: 'Routine cell not found' });
    }
    res.json(cell);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update routine cell' });
  }
});

// DELETE routine cell
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const cell = await RoutineCell.findByIdAndDelete(req.params.id);
    if (!cell) {
      return res.status(404).json({ error: 'Routine cell not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete routine cell' });
  }
});

// DELETE routine cell by time and day
router.delete('/cell/:day/:time', async (req: Request, res: Response) => {
  try {
    const cell = await RoutineCell.findOneAndDelete({
      day: req.params.day,
      time: req.params.time
    });
    if (!cell) {
      return res.status(404).json({ error: 'Routine cell not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete routine cell' });
  }
});

export default router;
