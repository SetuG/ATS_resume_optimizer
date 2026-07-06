export class RecommendationsEngine {
  generate(missingSkills: string[], atsScore: number, keywordScore: number): string[] {
    const recommendations: string[] = [];

    if (missingSkills.length > 0) {
      recommendations.push(`Consider adding these missing skills: ${missingSkills.slice(0, 5).join(', ')}.`);
    }

    if (atsScore < 80) {
      recommendations.push('Your ATS score is low. Ensure you have clear contact information and a well-structured skills section.');
    }

    if (keywordScore < 50) {
      recommendations.push('Your resume lacks keywords from the job description. Try to mirror the language used in the JD.');
    }

    if (recommendations.length === 0) {
      recommendations.push('Your resume looks great! Keep it up.');
    }

    return recommendations;
  }
}
