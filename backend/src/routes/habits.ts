import { Router, Request, Response } from 'express';
import { Habit } from '../models/Habit.js';

const router = Router();

// GET all habits
router.get('/', async (req: Request, res: Response) => {
  try {
    const habits = await Habit.find().sort({ createdAt: -1 });
    res.json(habits);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch habits' });
  }
});

// GET single habit
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const habit = await Habit.findById(req.params.id);
    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }
    res.json(habit);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch habit' });
  }
});

// POST new habit
router.post('/', async (req: Request, res: Response) => {
  try {
    const habit = new Habit(req.body);
    await habit.save();
    res.status(201).json(habit);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create habit' });
  }
});

// PUT update habit
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const habit = await Habit.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }
    res.json(habit);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update habit' });
  }
});

// DELETE habit
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const habit = await Habit.findByIdAndDelete(req.params.id);
    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete habit' });
  }
});

// PATCH toggle habit completion for today
router.patch('/:id/toggle', async (req: Request, res: Response) => {
  try {
    const habit = await Habit.findById(req.params.id);
    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }
    habit.completedToday = !habit.completedToday;
    if (habit.completedToday) {
      habit.streak += 1;
    }
    await habit.save();
    res.json(habit);
  } catch (error) {
    res.status(500).json({ error: 'Failed to toggle habit' });
  }
});

// PATCH update weekly progress
router.patch('/:id/progress', async (req: Request, res: Response) => {
  try {
    const { dayIndex, completed } = req.body;
    const habit = await Habit.findById(req.params.id);
    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }
    if (dayIndex >= 0 && dayIndex < 7) {
      habit.weeklyProgress[dayIndex] = completed;
      habit.markModified('weeklyProgress');
      await habit.save();
    }
    res.json(habit);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update progress' });
  }
});

export default router;
