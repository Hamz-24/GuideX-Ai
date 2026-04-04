import express from 'express';
import protect from '../middleware/auth.js';
import User from '../models/User.js';

const router = express.Router();
router.use(protect);

// GET /api/profile
router.get('/', (req, res) => res.json(req.user));

// PATCH /api/profile
router.patch('/', async (req, res) => {
  try {
    const { name, goal, level } = req.body;
    const updated = await User.findByIdAndUpdate(
      req.user._id,
      { name, goal, level },
      { new: true, runValidators: true }
    ).select('-passwordHash');
    res.json(updated);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

export default router;
