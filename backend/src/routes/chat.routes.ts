import { Router } from 'express';
import multer from 'multer';
import {
  getChatHistory,
  sendMessage,
  getConversation,
  analyzeSymptoms,
  getTTSAudio,
  processVoiceMessage,
  getChatStats
} from '../controllers/chat.controller';
import { protect, checkVerification } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { body, query } from 'express-validator';

const router = Router();

// Configure multer for audio uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
    files: 1
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('audio/')) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files are allowed'));
    }
  }
});

// Apply auth middleware to all routes
router.use(protect);
router.use(checkVerification);

// Chat routes
router.get('/history', getChatHistory);
router.get('/stats', getChatStats);
router.get('/conversation/:id', getConversation);

router.post('/message', [
  body('message').optional().trim(),
  body('conversationId').optional().isMongoId(),
  body('isVoiceMessage').optional().isBoolean(),
  body('audioData').optional().isString(),
  body('requestTTS').optional().isBoolean(),
  validate
], sendMessage);

router.post('/analyze-symptoms', [
  body('symptoms').isArray().notEmpty(),
  body('vitalSigns').optional().isObject(),
  body('age').optional().isInt({ min: 0, max: 120 }),
  body('gender').optional().isIn(['male', 'female', 'other']),
  validate
], analyzeSymptoms);

router.post('/tts', [
  body('text').notEmpty().trim().isLength({ min: 1, max: 1000 }),
  validate
], getTTSAudio);

router.post('/voice/process', 
  upload.single('audio'),
  [
    body('startTime').optional().isInt(),
    validate
  ],
  processVoiceMessage
);

// Emergency contacts
router.get('/emergency-contacts', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      ambulance: '102',
      police: '100',
      fire: '101',
      traffic: '103',
      womenHelpline: '1144',
      childHelpline: '1098',
      mentalHealth: '1660',
      hospitals: [
        { name: 'Bir Hospital', emergency: '01-4221119', location: 'Kathmandu' },
        { name: 'Norvic Hospital', emergency: '01-5970100', location: 'Kathmandu' },
        { name: 'Grande Hospital', emergency: '01-4982400', location: 'Kathmandu' },
        { name: 'Patan Hospital', emergency: '01-5522275', location: 'Lalitpur' },
        { name: 'Teaching Hospital', emergency: '01-4412304', location: 'Kathmandu' }
      ]
    }
  });
});

export default router;