// import { Router } from 'express';
// import {
//   getSymptoms,
//   analyzeSymptoms,
//   getHistory,
//   getCheckById
// } from '../controllers/symptom.controller';
// import { protect } from '../middleware/auth.middleware';
// import { validate } from '../middleware/validation.middleware';
// import { body, query } from 'express-validator';

// const router = Router();

// // All routes require authentication
// router.use(protect);

// // Get available symptoms
// router.get('/symptoms', getSymptoms);

// // Analyze symptoms
// router.post('/analyze',
//   [
//     body('symptoms').isArray().withMessage('Symptoms must be an array'),
//     body('age').isNumeric().withMessage('Age must be a number'),
//     body('sex').isIn(['male', 'female', 'other']).withMessage('Invalid sex'),
//     body('temperature').optional().isString(),
//     body('duration').optional().isString(),
//     body('description').optional().isString()
//   ],
//   validate,
//   analyzeSymptoms
// );

// // Get analysis history
// router.get('/history',
//   [
//     query('page').optional().isInt({ min: 1 }),
//     query('limit').optional().isInt({ min: 1, max: 50 })
//   ],
//   validate,
//   getHistory
// );

// // Get specific analysis
// router.get('/:id', getCheckById);

// export default router;

import { Router } from 'express';
import {
  getSymptoms,
  analyzeSymptoms,
  getHistory,
  getCheckById
} from '../controllers/symptom.controller';
import { protect } from '../middleware/auth.middleware';

const router = Router();

// Public routes (no authentication needed)
router.get('/symptoms', getSymptoms);
router.post('/analyze', analyzeSymptoms);

// Protected routes (require authentication)
router.use(protect);
router.get('/history', getHistory);
router.get('/:id', getCheckById);

export default router;