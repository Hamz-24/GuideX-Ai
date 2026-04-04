import express from 'express';
import protect from '../middleware/auth.js';
import RoadmapStep from '../models/RoadmapStep.js';

const router = express.Router();
router.use(protect);

// Default roadmap template
const ROADMAP_TEMPLATE = [
  { stepId: 'html-css', phase: 'beginner', name: 'HTML & CSS Basics' },
  { stepId: 'js-fundamentals', phase: 'beginner', name: 'JavaScript Fundamentals' },
  { stepId: 'git', phase: 'beginner', name: 'Git & Version Control' },
  { stepId: 'react-hooks', phase: 'beginner', name: 'Basic React Hooks' },
  { stepId: 'react-router', phase: 'intermediate', name: 'React Context & Routing' },
  { stepId: 'tailwind', phase: 'intermediate', name: 'Tailwind CSS Mastery' },
  { stepId: 'api-fetch', phase: 'intermediate', name: 'API Integration & Fetching' },
  { stepId: 'state-mgmt', phase: 'intermediate', name: 'State Management (Redux/Zustand)' },
  { stepId: 'nextjs', phase: 'advanced', name: 'Next.js & SSR' },
  { stepId: 'testing', phase: 'advanced', name: 'Testing (Jest/Cypress)' },
  { stepId: 'performance', phase: 'advanced', name: 'Performance Optimization' },
  { stepId: 'cicd', phase: 'advanced', name: 'CI/CD & Deployment' },
];

// GET /api/roadmap — seed if first time, then return
router.get('/', async (req, res) => {
  try {
    let steps = await RoadmapStep.find({ userId: req.user._id });
    if (steps.length === 0) {
      // Seed default roadmap for new user
      steps = await RoadmapStep.insertMany(
        ROADMAP_TEMPLATE.map(s => ({ ...s, userId: req.user._id }))
      );
    }
    res.json(steps);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// PATCH /api/roadmap/:stepId — toggle complete
router.patch('/:stepId', async (req, res) => {
  try {
    const step = await RoadmapStep.findOneAndUpdate(
      { userId: req.user._id, stepId: req.params.stepId },
      { completed: req.body.completed, completedAt: req.body.completed ? new Date() : null },
      { new: true }
    );
    if (!step) return res.status(404).json({ message: 'Step not found' });
    res.json(step);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

export default router;
