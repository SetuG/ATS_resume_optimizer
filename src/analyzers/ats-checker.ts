import { ParsedResume } from '../types';

export class AtsChecker {
  check(parsedResume: ParsedResume): number {
    let score = 100;
    
    // Deduct points for missing contact info
    if (!parsedResume.personal_info.email) score -= 10;
    if (!parsedResume.personal_info.phone) score -= 10;
    if (!parsedResume.personal_info.linkedin) score -= 5;
    
    // Deduct points for missing sections
    if (!parsedResume.skills || parsedResume.skills.length === 0) score -= 15;
    
    return Math.max(0, score);
  }
}
