import { ParsedJD } from '../types';
import skillsData from '../data/skills.json';

export class JdParser {
  parse(jdText: string): ParsedJD {
    const cleanText = jdText.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
    
    // Simple mock parsing for MVP
    const requiredSkills: string[] = [];
    const preferredSkills: string[] = [];

    // Basic skill extraction based on a predefined list
    const skillsList = skillsData.skills;
    skillsList.forEach(skill => {
      if (cleanText.includes(skill.toLowerCase())) {
        requiredSkills.push(skill);
      }
    });

    return {
      title: "Parsed Job Title", // In a real scenario, extract using NLP
      skills: {
        required: requiredSkills,
        preferred: preferredSkills,
      },
      responsibilities: [],
      qualifications: [],
    };
  }
}
