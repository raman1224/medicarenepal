// // // src/controllers/chat.controller.ts
// // import { Request, Response } from 'express';
// // import FreeAIService from '../services/ai.service';

// // interface ChatMessage {
// //   user: string;
// //   message: string;
// //   response: string;
// //   timestamp: Date;
// //   emergency?: {
// //     detected: boolean;
// //     severity: string;
// //     action: string;
// //   };
// // }

// // const chatHistories: Map<string, ChatMessage[]> = new Map();

// // export const getChatHistory = async (req: Request, res: Response): Promise<void> => {
// //   try {
// // const userId = (req as any).user?.id; 
// //   const history = chatHistories.get(userId) || [];

// //     res.status(200).json({

// //       success: true,
// //       data: history,
// //     });
// //   } catch (error: any) {
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error',
// //     });
// //   }
// // };

// // export const sendMessage = async (req: Request, res: Response): Promise<void> => {
// //   try {
// //     const { message, conversationId } = req.body;
// //  const userId = (req as any).user?.id;
// //     if (!message) {
// //       res.status(400).json({
// //         success: false,
// //         message: 'Message is required',
// //       });
// //       return;
// //     }

// //     // Get or create chat history
// //     let history = chatHistories.get(userId) || [];
// //     if (conversationId) {
// //       // In production, fetch conversation from database
// //       history = history.slice(-10); // Keep last 10 messages for context
// //     }

// //     // Check for emergency
// //     const emergencyDetection = FreeAIService.detectEmergency(message);

// //     // Get AI response
// //     const aiResponse = await FreeAIService.chatWithOllama(message, history);

// //     // Save message
// //     const chatMessage: ChatMessage = {
// //       user: userId,
// //       message,
// //       response: aiResponse,
// //       timestamp: new Date(),
// //       emergency: emergencyDetection.isEmergency ? {
        
// // detected: emergencyDetection.isEmergency, // Add detected property
// //         severity: emergencyDetection.severity,
// //         action: emergencyDetection.action,
// //       } : undefined,
// //         };

// //     history.push(chatMessage);
// //     chatHistories.set(userId, history);

// //     const responseData: any = {
// //       success: true,
// //       data: {
// //         message: aiResponse,
// //         timestamp: chatMessage.timestamp,
// //       },
// //     };

// //     // Add emergency alert if detected
// //     if (emergencyDetection.isEmergency) {
// //       responseData.emergency = {
// //         detected: true,
// //         severity: emergencyDetection.severity,
// //         action: emergencyDetection.action,
// //         note: 'Please seek immediate medical attention if symptoms are severe.',
// //       };
// //     }

// //     res.status(200).json(responseData);
// //   } catch (error: any) {
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error',
// //     });
// //   }
// // };

// // export const getConversation = async (req: Request, res: Response): Promise<void> => {
// //   try {
// //     const conversationId = req.params.id;
// //     // In production, fetch from database
// //     // For now, return empty array
// //     res.status(200).json({
// //       success: true,
// //       data: [],
// //     });
// //   } catch (error: any) {
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error',
// //     });
// //   }
// // };

// // export const deleteConversation = async (req: Request, res: Response): Promise<void> => {
// //   try {
// //     const conversationId = req.params.id;
// //     const userId = (req as any).user?.id; // FIXED: Use type assertion

// //     // In production, delete from database
// //     // For now, clear user's chat history
// //     chatHistories.delete(userId);

// //     res.status(200).json({
// //       success: true,
// //       message: 'Conversation deleted',
// //     });
// //   } catch (error: any) {
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error',
// //     });
// //   }
// // };

// // export const getEmergencyContacts = async (req: Request, res: Response): Promise<void> => {
// //   try {
// //     const contacts = {
// //       ambulance: process.env.EMERGENCY_PHONE || '102',
// //       police: process.env.POLICE_PHONE || '100',
// //       fire: process.env.FIRE_PHONE || '101',
// //       emergency: [
// //         { name: 'Ambulance', number: '102', description: 'Medical Emergency' },
// //         { name: 'Police', number: '100', description: 'Police Emergency' },
// //         { name: 'Fire Brigade', number: '101', description: 'Fire Emergency' },
// //         { name: 'Traffic Police', number: '103', description: 'Traffic Emergency' },
// //         { name: 'Women Helpline', number: '1144', description: 'Women and Child Emergency' },
// //       ],
// //       hospitals: [
// //         { name: 'Bir Hospital', emergency: '01-4221119' },
// //         { name: 'Norvic Hospital', emergency: '01-5970100' },
// //         { name: 'Grande Hospital', emergency: '01-4982400' },
// //       ],
// //     };

// //     res.status(200).json({
// //       success: true,
// //       data: contacts,
// //     });
// //   } catch (error: any) {
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error',
// //     });
// //   }
// // };

// // export const analyzeSymptoms = async (req: Request, res: Response): Promise<void> => {
// //   try {
// //     const { symptoms, vitalSigns } = req.body;

// //     if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
// //       res.status(400).json({
// //         success: false,
// //         message: 'Please provide symptoms array',
// //       });
// //       return;
// //     }

// //     const analysis = await FreeAIService.analyzeSymptoms(symptoms, vitalSigns);
// //     const doctorRecommendations = await FreeAIService.getDoctorRecommendations(symptoms);

// //     res.status(200).json({
// //       success: true,
// //       data: {
// //         ...analysis,
// //         doctorRecommendations,
// //         note: 'This is AI-generated analysis. Always consult a healthcare professional for proper diagnosis.',
// //       },
// //     });
// //   } catch (error: any) {
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error',
// //     });
// //   }
// // };







// import { Request, Response } from 'express';
// import FreeAIService, { ChatMessage } from '../services/ai.service';
// import mongoose from 'mongoose';

// // Chat Models
// interface DBChatMessage {
//   user: mongoose.Types.ObjectId;
//   message: string;
//   response: string;
//   timestamp: Date;
//   emergency?: {
//     detected: boolean;
//     severity: string;
//     action: string;
//   };
//   voiceNote?: {
//     audioUrl: string;
//     duration: number;
//   };
// }

// // In-memory cache for development (replace with Redis in production)
// const chatCache = new Map<string, DBChatMessage[]>();

// export const getChatHistory = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const userId = (req as any).user?.id;
    
//     if (!userId) {
//       res.status(401).json({
//         success: false,
//         message: 'User not authenticated'
//       });
//       return;
//     }

//     const history = chatCache.get(userId) || [];
    
//     res.status(200).json({
//       success: true,
//       data: history.slice(-50), // Last 50 messages
//       count: history.length
//     });
//   } catch (error: any) {
//     console.error('Get chat history error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error retrieving chat history'
//     });
//   }
// };

// export const sendMessage = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { message, conversationId, isVoiceMessage, audioData } = req.body;
//     const userId = (req as any).user?.id;

//     if (!userId) {
//       res.status(401).json({
//         success: false,
//         message: 'User not authenticated'
//       });
//       return;
//     }

//     let finalMessage = message;
    
//     // Handle voice message
//     if (isVoiceMessage && audioData) {
//       try {
//         const audioBuffer = Buffer.from(audioData, 'base64');
//         finalMessage = await FreeAIService.speechToText(audioBuffer);
//       } catch (error) {
//         console.error('Voice processing error:', error);
//         finalMessage = "[Voice message - could not transcribe]";
//       }
//     }

//     if (!finalMessage || finalMessage.trim().length === 0) {
//       res.status(400).json({
//         success: false,
//         message: 'Message cannot be empty'
//       });
//       return;
//     }

//     // Get chat history
//     let history = chatCache.get(userId) || [];
    
//     // Convert to AI message format
//     const aiHistory: ChatMessage[] = history.map(msg => ({
//       role: 'user',
//       content: msg.message,
//       timestamp: msg.timestamp
//     }));

//     // Detect emergency
//     const emergencyDetection = FreeAIService.detectEmergency(finalMessage);

//     // Get AI response
//     const aiResponse = await FreeAIService.chat(finalMessage, aiHistory);

//     // Generate TTS audio if requested
//     let ttsAudio: string | null = null;
//     if (req.body.requestTTS === true) {
//       const audioBuffer = await FreeAIService.textToSpeech(aiResponse);
//       if (audioBuffer) {
//         ttsAudio = audioBuffer.toString('base64');
//       }
//     }

//     // Save message
//     const chatMessage: DBChatMessage = {
//       user: new mongoose.Types.ObjectId(userId),
//       message: finalMessage,
//       response: aiResponse,
//       timestamp: new Date(),
//       emergency: emergencyDetection.isEmergency ? {
//         detected: true,
//         severity: emergencyDetection.severity,
//         action: emergencyDetection.action
//       } : undefined,
//       voiceNote: isVoiceMessage && audioData ? {
//         audioUrl: `/api/v1/chat/audio/${Date.now()}`,
//         duration: audioData.length / 1000 // Approximate
//       } : undefined
//     };

//     history.push(chatMessage);
    
//     // Keep only last 100 messages in cache
//     if (history.length > 100) {
//       history = history.slice(-100);
//     }
    
//     chatCache.set(userId, history);

//     // Prepare response
//     const responseData: any = {
//       success: true,
//       data: {
//         messageId: Date.now().toString(),
//         userMessage: finalMessage,
//         aiResponse: aiResponse,
//         timestamp: chatMessage.timestamp,
//         isVoiceTranscribed: isVoiceMessage,
//         ttsAvailable: ttsAudio !== null
//       }
//     };

//     // Add TTS audio if generated
//     if (ttsAudio) {
//       responseData.data.ttsAudio = ttsAudio;
//       responseData.data.audioFormat = 'audio/mp3';
//     }

//     // Add emergency alert if detected
//     if (emergencyDetection.isEmergency) {
//       responseData.emergency = {
//         detected: true,
//         severity: emergencyDetection.severity,
//         action: emergencyDetection.action,
//         confidence: emergencyDetection.confidence,
//         emergencyContacts: {
//           ambulance: '102',
//           police: '100',
//           fire: '101',
//           womenHelpline: '1144'
//         }
//       };
//     }

//     res.status(200).json(responseData);

//   } catch (error: any) {
//     console.error('Send message error:', error);
    
//     if (error.message.includes('rate limit')) {
//       res.status(429).json({
//         success: false,
//         message: 'Rate limit exceeded. Please try again in a minute.',
//         retryAfter: 60
//       });
//     } else {
//       res.status(500).json({
//         success: false,
//         message: 'Failed to process message. Please try again.',
//         error: process.env.NODE_ENV === 'development' ? error.message : undefined
//       });
//     }
//   }
// };

// export const getConversation = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const conversationId = req.params.id;
//     const userId = (req as any).user?.id;

//     // For now, return user's chat history
//     const history = chatCache.get(userId) || [];
    
//     res.status(200).json({
//       success: true,
//       data: {
//         conversationId,
//         messages: history.filter(msg => 
//           msg.timestamp.getTime() > Date.now() - 24 * 60 * 60 * 1000 // Last 24 hours
//         ),
//         createdAt: new Date(),
//         updatedAt: new Date()
//       }
//     });
//   } catch (error: any) {
//     console.error('Get conversation error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error'
//     });
//   }
// };

// export const analyzeSymptoms = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { symptoms, vitalSigns, age, gender } = req.body;

//     if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
//       res.status(400).json({
//         success: false,
//         message: 'Please provide an array of symptoms'
//       });
//       return;
//     }

//     const analysis = await FreeAIService.analyzeSymptoms(symptoms, {
//       ...vitalSigns,
//       age,
//       gender
//     });

//     // Get ICD-10 codes for symptoms
//     const icdCodes = await FreeAIService.getICDCodes(symptoms);

//     res.status(200).json({
//       success: true,
//       data: {
//         ...analysis,
//         icdCodes,
//         disclaimer: 'This AI analysis is for informational purposes only. Always consult a qualified healthcare professional for diagnosis and treatment.',
//         suggestedNextSteps: [
//           'Monitor symptoms closely',
//           'Keep a symptom diary',
//           'Consult a doctor if symptoms worsen',
//           'Seek emergency care for severe symptoms'
//         ]
//       }
//     });
//   } catch (error: any) {
//     console.error('Analyze symptoms error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to analyze symptoms'
//     });
//   }
// };

// export const getTTSAudio = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { text } = req.body;
    
//     if (!text) {
//       res.status(400).json({
//         success: false,
//         message: 'Text is required for TTS'
//       });
//       return;
//     }

//     const audioBuffer = await FreeAIService.textToSpeech(text);
    
//     if (!audioBuffer) {
//       res.status(500).json({
//         success: false,
//         message: 'Failed to generate audio'
//       });
//       return;
//     }

//     res.setHeader('Content-Type', 'audio/mpeg');
//     res.setHeader('Content-Length', audioBuffer.length);
//     res.send(audioBuffer);
//   } catch (error: any) {
//     console.error('TTS error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'TTS service error'
//     });
//   }
// };

// export const processVoiceMessage = async (req: Request, res: Response): Promise<void> => {
//   try {
//     if (!req.file) {
//       res.status(400).json({
//         success: false,
//         message: 'Audio file is required'
//       });
//       return;
//     }

//     const audioBuffer = req.file.buffer;
//     const text = await FreeAIService.speechToText(audioBuffer);

//     res.status(200).json({
//       success: true,
//       data: {
//         transcribedText: text,
//         audioLength: audioBuffer.length,
//         processingTime: Date.now() - req.body.startTime
//       }
//     });
//   } catch (error: any) {
//     console.error('Voice processing error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to process voice message'
//     });
//   }
// };

// export const getChatStats = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const userId = (req as any).user?.id;
//     const history = chatCache.get(userId) || [];
    
//     const emergencyCount = history.filter(msg => msg.emergency?.detected).length;
//     const voiceCount = history.filter(msg => msg.voiceNote).length;
    
//     res.status(200).json({
//       success: true,
//       data: {
//         totalMessages: history.length,
//         emergencyMessages: emergencyCount,
//         voiceMessages: voiceCount,
//         firstChat: history.length > 0 ? history[0].timestamp : null,
//         lastChat: history.length > 0 ? history[history.length - 1].timestamp : null,
//         aiProvider: process.env.AI_PROVIDER || 'gemini'
//       }
//     });
//   } catch (error: any) {
//     console.error('Get chat stats error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to get chat statistics'
//     });
//   }
// };





import { Request, Response } from 'express';
import FreeAIService, { ChatMessage } from '../services/ai.service';
import mongoose from 'mongoose';

// Chat Models
interface DBChatMessage {
  user: mongoose.Types.ObjectId;
  message: string;
  response: string;
  timestamp: Date;
  emergency?: {
    detected: boolean;
    severity: string;
    action: string;
  };
  voiceNote?: {
    audioUrl: string;
    duration: number;
  };
}

// In-memory cache for development
const chatCache = new Map<string, DBChatMessage[]>();

export const getChatHistory = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.id;
    
    if (!userId) {
      res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
      return;
    }

    const history = chatCache.get(userId) || [];
    
    res.status(200).json({
      success: true,
      data: history.slice(-50),
      count: history.length
    });
  } catch (error: any) {
    console.error('Get chat history error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving chat history'
    });
  }
};

export const sendMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { message, conversationId, isVoiceMessage, audioData } = req.body;
    const userId = (req as any).user?.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
      return;
    }

    let finalMessage = message;
    
    // Handle voice message
    if (isVoiceMessage && audioData) {
      try {
        const audioBuffer = Buffer.from(audioData, 'base64');
        finalMessage = await FreeAIService.speechToText(audioBuffer);
      } catch (error) {
        console.error('Voice processing error:', error);
        finalMessage = "[Voice message received]";
      }
    }

    if (!finalMessage || finalMessage.trim().length === 0) {
      res.status(400).json({
        success: false,
        message: 'Message cannot be empty'
      });
      return;
    }

    // Get chat history
    let history = chatCache.get(userId) || [];
    
    // Convert to AI message format
    const aiHistory: ChatMessage[] = history.map(msg => ({
      role: 'user',
      content: msg.message,
      timestamp: msg.timestamp
    }));

    // Detect emergency
    const emergencyDetection = FreeAIService.detectEmergency(finalMessage);

    // Get AI response
    const aiResponse = await FreeAIService.chat(finalMessage, aiHistory);

    // Generate TTS audio if requested
    let ttsAudio: string | null = null;
    if (req.body.requestTTS === true) {
      const audioBuffer = await FreeAIService.textToSpeech(aiResponse);
      if (audioBuffer) {
        ttsAudio = audioBuffer.toString('base64');
      }
    }

    // Save message
    const chatMessage: DBChatMessage = {
      user: new mongoose.Types.ObjectId(userId),
      message: finalMessage,
      response: aiResponse,
      timestamp: new Date(),
      emergency: emergencyDetection.isEmergency ? {
        detected: true,
        severity: emergencyDetection.severity,
        action: emergencyDetection.action
      } : undefined,
      voiceNote: isVoiceMessage && audioData ? {
        audioUrl: `/api/v1/chat/audio/${Date.now()}`,
        duration: audioData.length / 1000
      } : undefined
    };

    history.push(chatMessage);
    
    // Keep only last 100 messages in cache
    if (history.length > 100) {
      history = history.slice(-100);
    }
    
    chatCache.set(userId, history);

    // Prepare response
    const responseData: any = {
      success: true,
      data: {
        messageId: Date.now().toString(),
        userMessage: finalMessage,
        aiResponse: aiResponse,
        timestamp: chatMessage.timestamp,
        isVoiceTranscribed: isVoiceMessage,
        ttsAvailable: ttsAudio !== null
      }
    };

    // Add TTS audio if generated
    if (ttsAudio) {
      responseData.data.ttsAudio = ttsAudio;
      responseData.data.audioFormat = 'audio/mp3';
    }

    // Add emergency alert if detected
    if (emergencyDetection.isEmergency) {
      responseData.emergency = {
        detected: true,
        severity: emergencyDetection.severity,
        action: emergencyDetection.action,
        confidence: emergencyDetection.confidence,
        emergencyContacts: {
          ambulance: '102',
          police: '100',
          fire: '101',
          womenHelpline: '1144'
        }
      };
    }

    res.status(200).json(responseData);

  } catch (error: any) {
    console.error('Send message error:', error);
    
    if (error.message.includes('rate limit')) {
      res.status(429).json({
        success: false,
        message: 'Rate limit exceeded. Please try again in a minute.',
        retryAfter: 60
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to process message. Please try again.',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
};

export const getConversation = async (req: Request, res: Response): Promise<void> => {
  try {
    const conversationId = req.params.id;
    const userId = (req as any).user?.id;

    const history = chatCache.get(userId) || [];
    
    res.status(200).json({
      success: true,
      data: {
        conversationId,
        messages: history.filter(msg => 
          msg.timestamp.getTime() > Date.now() - 24 * 60 * 60 * 1000
        ),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    });
  } catch (error: any) {
    console.error('Get conversation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const analyzeSymptoms = async (req: Request, res: Response): Promise<void> => {
  try {
    const { symptoms, vitalSigns, age, gender } = req.body;

    if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
      res.status(400).json({
        success: false,
        message: 'Please provide an array of symptoms'
      });
      return;
    }

    const analysis = await FreeAIService.analyzeSymptoms(symptoms, {
      ...vitalSigns,
      age,
      gender
    });

    // Fix: Use the public method
    const icdCodes = await FreeAIService.getICDCodesPublic(symptoms);

    res.status(200).json({
      success: true,
      data: {
        ...analysis,
        icdCodes,
        disclaimer: 'This AI analysis is for informational purposes only. Always consult a qualified healthcare professional for diagnosis and treatment.',
        suggestedNextSteps: [
          'Monitor symptoms closely',
          'Keep a symptom diary',
          'Consult a doctor if symptoms worsen',
          'Seek emergency care for severe symptoms'
        ]
      }
    });
  } catch (error: any) {
    console.error('Analyze symptoms error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to analyze symptoms'
    });
  }
};

export const getTTSAudio = async (req: Request, res: Response): Promise<void> => {
  try {
    const { text } = req.body;
    
    if (!text) {
      res.status(400).json({
        success: false,
        message: 'Text is required for TTS'
      });
      return;
    }

    const audioBuffer = await FreeAIService.textToSpeech(text);
    
    if (!audioBuffer) {
      res.status(500).json({
        success: false,
        message: 'Failed to generate audio'
      });
      return;
    }

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', audioBuffer.length);
    res.send(audioBuffer);
  } catch (error: any) {
    console.error('TTS error:', error);
    res.status(500).json({
      success: false,
      message: 'TTS service error'
    });
  }
};

export const processVoiceMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({
        success: false,
        message: 'Audio file is required'
      });
      return;
    }

    const audioBuffer = req.file.buffer;
    const text = await FreeAIService.speechToText(audioBuffer);

    res.status(200).json({
      success: true,
      data: {
        transcribedText: text,
        audioLength: audioBuffer.length,
        processingTime: Date.now() - req.body.startTime
      }
    });
  } catch (error: any) {
    console.error('Voice processing error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to process voice message'
    });
  }
};

export const getChatStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.id;
    const history = chatCache.get(userId) || [];
    
    const emergencyCount = history.filter(msg => msg.emergency?.detected).length;
    const voiceCount = history.filter(msg => msg.voiceNote).length;
    
    res.status(200).json({
      success: true,
      data: {
        totalMessages: history.length,
        emergencyMessages: emergencyCount,
        voiceMessages: voiceCount,
        firstChat: history.length > 0 ? history[0].timestamp : null,
        lastChat: history.length > 0 ? history[history.length - 1].timestamp : null,
        aiProvider: process.env.AI_PROVIDER || 'gemini'
      }
    });
  } catch (error: any) {
    console.error('Get chat stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get chat statistics'
    });
  }
};

// Add delete conversation function
export const deleteConversation = async (req: Request, res: Response): Promise<void> => {
  try {
    const conversationId = req.params.id;
    const userId = (req as any).user?.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
      return;
    }

    // Clear user's chat history
    chatCache.delete(userId);

    res.status(200).json({
      success: true,
      message: 'Conversation deleted successfully'
    });
  } catch (error: any) {
    console.error('Delete conversation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete conversation'
    });
  }
};