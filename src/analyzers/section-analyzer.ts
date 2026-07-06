import { ParsedResume } from '../types';

export class SectionAnalyzer {
  analyze(parsedResume: ParsedResume): number {
    let score = 0;
    let maxScore = 100;
    
    // Simplistic section scoring
    if (parsedResume.skills && parsedResume.skills.length > 0) score += 40;
    if (parsedResume.personal_info && Object.values(parsedResume.personal_info).some(v => v !== undefined)) score += 30;
    // Assuming experience and education would be parsed, adding placeholders
    // if (parsedResume.experience.length > 0) score += 20;
    // if (parsedResume.education.length > 0) score += 10;
    
    // Padding the score since experience/education parsing is mock for now
    score += 30; 

    return Math.min(score, maxScore);
  }
}
