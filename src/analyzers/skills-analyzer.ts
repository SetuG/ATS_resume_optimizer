export class SkillsAnalyzer {
  analyze(resumeSkills: string[], jdSkills: { required: string[], preferred: string[] }) {
    const allJdSkills = [...jdSkills.required, ...jdSkills.preferred];
    
    // Simple case-insensitive matching
    const matchedSkills = resumeSkills.filter(rs => 
      allJdSkills.some(jds => jds.toLowerCase() === rs.toLowerCase())
    );
    
    const missingSkills = allJdSkills.filter(jds => 
      !resumeSkills.some(rs => rs.toLowerCase() === jds.toLowerCase())
    );

    return {
      matchedSkills,
      missingSkills
    };
  }
}
