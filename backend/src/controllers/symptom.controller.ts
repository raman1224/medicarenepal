import { Request, Response } from 'express';
import infermedicaService from '../services/infermedica.service';
import SymptomCheck from '../models/SymptomCheck';

interface Evidence {
  id: string;
  choice_id: 'present' | 'absent' | 'unknown';
}

export const getSymptoms = async (req: Request, res: Response): Promise<void> => {
  try {
    const symptoms = await infermedicaService.getSymptoms();
    res.status(200).json({
      success: true,
      data: symptoms
    });
  } catch (error: any) {
    console.error('Get symptoms error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch symptoms',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const analyzeSymptoms = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      symptoms,
      age,
      sex,
      temperature,
      bloodPressure,
      duration,
      description,
      foodIntake,
      medications
    } = req.body;

    if (!symptoms || symptoms.length === 0) {
      res.status(400).json({
        success: false,
        message: 'Please provide at least one symptom'
      });
      return;
    }

    if (!age || !sex) {
      res.status(400).json({
        success: false,
        message: 'Age and sex are required'
      });
      return;
    }

    // Map symptoms to Infermedica evidence
    const evidence: Evidence[] = await infermedicaService.mapSymptomsToIds(symptoms);

    // Get diagnosis from Infermedica
    const diagnosis = await infermedicaService.getDiagnosis({
      sex: sex.toLowerCase(),
      age: parseInt(age),
      evidence
    });

    // Get detailed explanations for top conditions
    const conditionsWithDetails = await Promise.all(
      (diagnosis.conditions || []).slice(0, 5).map(async (condition: any) => {
        const conditionInfo = await infermedicaService.getConditionInfo(condition.id);
        return {
          id: condition.id,
          name: condition.name,
          commonName: condition.common_name,
          probability: (condition.probability * 100).toFixed(1),
          description: conditionInfo?.description || `Information about ${condition.name}`,
          prevalence: conditionInfo?.prevalence || 'Common',
          severity: getSeverity(condition.probability, condition.name),
          icd10: conditionInfo?.icd10_code || 'N/A'
        };
      })
    );

    // Determine urgency level
    const urgencyLevel = calculateUrgency(symptoms, temperature, diagnosis.conditions);
    
    // Generate personalized recommendations
    const recommendations = generateRecommendations(urgencyLevel, conditionsWithDetails, symptoms);
    
    // Get lifestyle advice
    const lifestyleAdvice = getLifestyleAdvice(conditionsWithDetails, symptoms);
    
    // Get warning signs
    const warningSigns = getWarningSigns(urgencyLevel, conditionsWithDetails);
    
    // Save to database
    const symptomCheck = new SymptomCheck({
      user: (req as any).user?.id,
      symptoms,
      age,
      sex,
      temperature,
      bloodPressure,
      duration,
      description,
      foodIntake,
      medications,
      diagnosis: conditionsWithDetails,
      urgencyLevel,
      recommendations,
      createdAt: new Date()
    });
    
    await symptomCheck.save();

    res.status(200).json({
      success: true,
      data: {
        diagnosis: conditionsWithDetails,
        urgency: urgencyLevel,
        recommendations,
        lifestyleAdvice,
        warningSigns,
        nextSteps: getNextSteps(urgencyLevel),
        checkId: symptomCheck._id
      }
    });
    
  } catch (error: any) {
    console.error('Symptom analysis error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to analyze symptoms',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const getHistory = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.id;
    const { page = 1, limit = 10 } = req.query;
    
    const checks = await SymptomCheck.find({ user: userId })
      .sort({ createdAt: -1 })
      .skip((parseInt(page as string) - 1) * parseInt(limit as string))
      .limit(parseInt(limit as string));
    
    const total = await SymptomCheck.countDocuments({ user: userId });
    
    res.status(200).json({
      success: true,
      data: checks,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total,
        pages: Math.ceil(total / parseInt(limit as string))
      }
    });
  } catch (error: any) {
    console.error('Get history error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch history'
    });
  }
};

export const getCheckById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = (req as any).user?.id;
    
    const check = await SymptomCheck.findOne({ _id: id, user: userId });
    
    if (!check) {
      res.status(404).json({
        success: false,
        message: 'Check not found'
      });
      return;
    }
    
    res.status(200).json({
      success: true,
      data: check
    });
  } catch (error: any) {
    console.error('Get check error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch check'
    });
  }
};

// Helper functions
function getSeverity(probability: number, conditionName: string): string {
  if (conditionName.toLowerCase().includes('cancer') || 
      conditionName.toLowerCase().includes('heart') ||
      conditionName.toLowerCase().includes('stroke')) {
    return 'High';
  }
  
  if (probability > 0.7) return 'High';
  if (probability > 0.4) return 'Moderate';
  return 'Low';
}

function calculateUrgency(symptoms: string[], temperature: string, conditions: any[]): string {
  const urgentSymptoms = [
    'Chest pain', 'Shortness of breath', 'Severe bleeding', 
    'Loss of consciousness', 'Seizure', 'Stroke', 'Heart attack'
  ];
  
  const hasUrgentSymptom = symptoms.some(s => urgentSymptoms.includes(s));
  
  if (hasUrgentSymptom) return 'Critical';
  
  const temp = parseFloat(temperature);
  if (!isNaN(temp) && temp > 39.5) return 'High';
  
  const hasHighRiskCondition = conditions.some((c: any) => 
    c.name.toLowerCase().includes('pneumonia') || 
    c.name.toLowerCase().includes('heart') ||
    c.name.toLowerCase().includes('cancer')
  );
  
  if (hasHighRiskCondition) return 'High';
  
  if (symptoms.length > 5 || temp > 38.5) return 'Moderate';
  
  return 'Low';
}

function generateRecommendations(urgency: string, conditions: any[], symptoms: string[]): any {
  const baseRecommendations = {
    do: [],
    dont: [],
    medications: [],
    homeCare: []
  };
  
  if (urgency === 'Critical') {
    baseRecommendations.do = [
      'Seek emergency medical attention immediately',
      'Call emergency services (102)',
      'Do not drive yourself - get someone to take you',
      'Bring a list of your symptoms and medications'
    ];
    baseRecommendations.dont = [
      'Do not wait or delay seeking care',
      'Do not eat or drink until evaluated',
      'Do not drive yourself'
    ];
  } else if (urgency === 'High') {
    baseRecommendations.do = [
      'Visit your doctor within 24 hours',
      'Rest and stay hydrated',
      'Monitor symptoms closely',
      'Keep a symptom diary'
    ];
    baseRecommendations.dont = [
      'Do not ignore worsening symptoms',
      'Avoid strenuous activity',
      'Do not self-medicate without consulting doctor'
    ];
  } else {
    baseRecommendations.do = [
      'Rest at home and stay hydrated',
      'Monitor your temperature',
      'Get plenty of sleep',
      'Eat light, nutritious meals'
    ];
    baseRecommendations.dont = [
      'Avoid smoking and alcohol',
      'Don\'t skip meals',
      'Avoid self-medication'
    ];
  }
  
  // Add condition-specific recommendations
  conditions.forEach(condition => {
    if (condition.name.toLowerCase().includes('flu') || 
        condition.name.toLowerCase().includes('cold')) {
      baseRecommendations.medications.push({
        name: 'Paracetamol 500mg',
        for: 'Fever and pain',
        dosage: '1 tablet every 6 hours as needed',
        note: 'Do not exceed 4g in 24 hours'
      });
      baseRecommendations.homeCare.push(
        'Gargle with warm salt water for sore throat',
        'Use honey and ginger tea for cough',
        'Use humidifier for congestion'
      );
    } else if (condition.name.toLowerCase().includes('allergy')) {
      baseRecommendations.medications.push({
        name: 'Cetirizine 10mg',
        for: 'Allergy symptoms',
        dosage: '1 tablet daily',
        note: 'May cause drowsiness'
      });
      baseRecommendations.homeCare.push(
        'Avoid known allergens',
        'Use saline nasal spray',
        'Keep windows closed during high pollen'
      );
    }
  });
  
  return baseRecommendations;
}

function getLifestyleAdvice(conditions: any[], symptoms: string[]): any {
  return {
    diet: [
      'Eat light, easily digestible foods',
      'Stay hydrated with water, herbal tea, clear soups',
      'Avoid spicy, oily, and processed foods',
      'Include fruits rich in vitamin C'
    ],
    rest: [
      'Get 7-9 hours of sleep',
      'Take short naps if tired',
      'Avoid screen time before bed'
    ],
    activity: [
      'Light walking if energy permits',
      'Avoid strenuous exercise until recovered',
      'Practice deep breathing exercises'
    ]
  };
}

function getWarningSigns(urgency: string, conditions: any[]): string[] {
  const warnings = [];
  
  if (urgency === 'Critical') {
    warnings.push('Difficulty breathing or chest pain');
    warnings.push('Sudden confusion or fainting');
    warnings.push('Inability to stay awake');
    warnings.push('Severe headache with stiff neck');
  } else if (urgency === 'High') {
    warnings.push('Fever above 39.5°C (103.1°F)');
    warnings.push('Symptoms worsening after 48 hours');
    warnings.push('Dehydration signs - dark urine, dry mouth');
    warnings.push('Severe pain not relieved by rest');
  } else {
    warnings.push('Fever lasting more than 3 days');
    warnings.push('Persistent vomiting or diarrhea');
    warnings.push('Rash that spreads quickly');
    warnings.push('Symptoms interfering with daily activities');
  }
  
  return warnings;
}

function getNextSteps(urgency: string): string[] {
  if (urgency === 'Critical') {
    return ['Go to emergency room now', 'Call emergency services'];
  } else if (urgency === 'High') {
    return ['Schedule doctor appointment today', 'Monitor symptoms every 4 hours'];
  } else {
    return ['Rest and monitor for 24 hours', 'Follow home care advice', 'Contact doctor if symptoms worsen'];
  }
}