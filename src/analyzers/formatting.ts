export class FormattingAnalyzer {
  analyze(rawText: string): number {
    let score = 100;
    
    // Very basic formatting heuristics for MVP
    const length = rawText.length;
    if (length > 10000) score -= 20; // Too long
    if (length < 500) score -= 30; // Too short
    
    return Math.max(0, score);
  }
}
