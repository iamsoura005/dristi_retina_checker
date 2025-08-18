import { useState, useCallback } from 'react';
import { 
  TestSession, 
  PlateResult, 
  ColorVisionResult, 
  ColorVisionType 
} from '../types/colorTest';
import { ishiharaPlates } from '../data/ishiharaPlates';

export const useColorBlindnessTest = () => {
  const [testSession, setTestSession] = useState<TestSession>({
    id: '',
    timestamp: new Date(),
    results: [],
    classification: 'normal',
    accuracy: 0,
    totalTime: 0,
    recommendationsShown: false
  });

  const submitAnswer = useCallback((plateId: number, answer: string | null, timeTaken: number) => {
    const plate = ishiharaPlates.find(p => p.id === plateId);
    if (!plate) return;

    const result: PlateResult = {
      plateId: plateId.toString(),
      userAnswer: answer,
      correctAnswers: plate.correctAnswers,
      isCorrect: false,
      timeTaken
    };

    // Check if answer is correct for normal vision
    if (answer && plate.correctAnswers.normal.includes(answer)) {
      result.isCorrect = true;
    } else if (!answer && plate.correctAnswers.normal.includes('')) {
      result.isCorrect = true;
    }

    // Determine deficiency type based on answer
    if (answer) {
      if (plate.correctAnswers.protan.includes(answer)) {
        result.deficiencyType = 'protan';
      } else if (plate.correctAnswers.deutan.includes(answer)) {
        result.deficiencyType = 'deutan';
      } else if (plate.correctAnswers.tritan.includes(answer)) {
        result.deficiencyType = 'tritan';
      }
    } else {
      // No answer provided - check if this indicates a deficiency
      if (plate.correctAnswers.protan.includes('') || plate.correctAnswers.deutan.includes('')) {
        result.deficiencyType = 'red-green';
      }
    }

    setTestSession(prev => ({
      ...prev,
      results: [...prev.results, result],
      totalTime: prev.totalTime + timeTaken
    }));
  }, []);

  const calculateResults = useCallback((): ColorVisionResult => {
    const results = testSession.results;
    const totalPlates = results.length;
    const correctAnswers = results.filter(r => r.isCorrect).length;
    const accuracy = totalPlates > 0 ? correctAnswers / totalPlates : 0;

    // Count deficiency indicators
    const protanErrors = results.filter(r => r.deficiencyType === 'protan').length;
    const deutanErrors = results.filter(r => r.deficiencyType === 'deutan').length;
    const tritanErrors = results.filter(r => r.deficiencyType === 'tritan').length;

    // Determine color vision type
    let visionType: ColorVisionType = 'normal';
    let severity: 'mild' | 'moderate' | 'strong' | 'complete' = 'mild';
    let confidence = accuracy;

    if (accuracy >= 0.85) {
      visionType = 'normal';
      confidence = Math.min(0.95, accuracy + 0.1);
    } else if (protanErrors >= 2) {
      visionType = accuracy > 0.5 ? 'protanomaly' : 'protanopia';
      severity = accuracy > 0.5 ? 'mild' : accuracy > 0.3 ? 'moderate' : 'strong';
    } else if (deutanErrors >= 2) {
      visionType = accuracy > 0.5 ? 'deuteranomaly' : 'deuteranopia';
      severity = accuracy > 0.5 ? 'mild' : accuracy > 0.3 ? 'moderate' : 'strong';
    } else if (tritanErrors >= 1) {
      visionType = accuracy > 0.6 ? 'tritanomaly' : 'tritanopia';
      severity = accuracy > 0.6 ? 'mild' : 'moderate';
    } else if (accuracy < 0.5) {
      // Multiple deficiencies or severe impairment
      visionType = 'monochromacy';
      severity = 'complete';
    }

    return getColorVisionResult(visionType, severity, confidence);
  }, [testSession.results]);

  const getColorVisionResult = (
    type: ColorVisionType, 
    severity: 'mild' | 'moderate' | 'strong' | 'complete',
    confidence: number
  ): ColorVisionResult => {
    const baseResult = {
      type,
      severity,
      confidence,
      affectedColors: [] as string[],
      prevalence: '',
      description: '',
      recommendations: [] as string[],
      dailyImpact: [] as string[]
    };

    switch (type) {
      case 'normal':
        return {
          ...baseResult,
          description: 'Normal Color Vision',
          prevalence: 'Most common (92% of men, 99.5% of women)',
          recommendations: [
            'Your color vision appears normal',
            'Continue regular eye exams',
            'No special accommodations needed'
          ],
          dailyImpact: [
            'No difficulty distinguishing colors',
            'Can see the full color spectrum',
            'No impact on daily activities'
          ]
        };

      case 'protanomaly':
      case 'protanopia':
        return {
          ...baseResult,
          description: type === 'protanomaly' ? 'Protanomaly (Red Weakness)' : 'Protanopia (Red Blindness)',
          affectedColors: ['Red', 'Orange', 'Yellow-Green'],
          prevalence: 'Affects about 1% of men, rare in women',
          recommendations: [
            'Consult an eye care professional for confirmation',
            'Consider color-correcting glasses or apps',
            'Use high contrast settings on devices',
            'Be aware of traffic light positioning (red on top)'
          ],
          dailyImpact: [
            'Difficulty distinguishing red from green',
            'Traffic lights may appear yellow/white',
            'Some fruits may look similar when ripe',
            'Certain color-coded information may be challenging'
          ]
        };

      case 'deuteranomaly':
      case 'deuteranopia':
        return {
          ...baseResult,
          description: type === 'deuteranomaly' ? 'Deuteranomaly (Green Weakness)' : 'Deuteranopia (Green Blindness)',
          affectedColors: ['Green', 'Red', 'Yellow'],
          prevalence: 'Most common type, affects 5% of men, rare in women',
          recommendations: [
            'Consult an eye care professional for confirmation',
            'Consider color-correcting glasses or apps',
            'Use pattern or texture cues in addition to color',
            'Adjust device settings for better contrast'
          ],
          dailyImpact: [
            'Difficulty distinguishing green from red',
            'Grass and autumn leaves may look similar',
            'Some color-coded charts may be difficult',
            'Certain clothing combinations may clash unknowingly'
          ]
        };

      case 'tritanomaly':
      case 'tritanopia':
        return {
          ...baseResult,
          description: type === 'tritanomaly' ? 'Tritanomaly (Blue Weakness)' : 'Tritanopia (Blue Blindness)',
          affectedColors: ['Blue', 'Yellow', 'Violet'],
          prevalence: 'Very rare, affects less than 0.01% of people',
          recommendations: [
            'Consult an eye care professional immediately',
            'May indicate underlying eye condition',
            'Regular monitoring recommended',
            'Consider genetic counseling'
          ],
          dailyImpact: [
            'Difficulty distinguishing blue from green',
            'Yellow may appear pink or red',
            'Sky and water may look similar',
            'Some digital displays may be challenging'
          ]
        };

      case 'monochromacy':
        return {
          ...baseResult,
          description: 'Severe Color Vision Deficiency',
          affectedColors: ['All colors'],
          prevalence: 'Extremely rare, less than 0.001% of people',
          recommendations: [
            'Consult an eye care professional immediately',
            'Comprehensive eye examination needed',
            'May require special accommodations',
            'Consider assistive technologies'
          ],
          dailyImpact: [
            'Severe difficulty with all color discrimination',
            'May see world in shades of gray',
            'Significant impact on daily activities',
            'May affect career choices'
          ]
        };

      default:
        return baseResult;
    }
  };

  const resetTest = useCallback(() => {
    setTestSession({
      id: Date.now().toString(),
      timestamp: new Date(),
      results: [],
      classification: 'normal',
      accuracy: 0,
      totalTime: 0,
      recommendationsShown: false
    });
  }, []);

  const isTestComplete = testSession.results.length >= ishiharaPlates.length;

  return {
    testSession,
    submitAnswer,
    calculateResults,
    resetTest,
    isTestComplete
  };
};
