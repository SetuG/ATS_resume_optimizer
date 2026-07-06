export class ScoringEngine {
  calculate(
    atsScore: number, 
    keywordScore: number, 
    sectionScore: number, 
    formatScore: number
  ): number {
    // Combine based on weights: ATS (30%), Keyword (35%), Section (20%), Formatting (15%)
    const score = (atsScore * 0.30) + (keywordScore * 0.35) + (sectionScore * 0.20) + (formatScore * 0.15);
    return Math.round(score);
  }
}
