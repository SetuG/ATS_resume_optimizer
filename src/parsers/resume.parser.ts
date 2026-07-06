import { ParsedResume } from '../types';
import skillsData from '../data/skills.json';

export class ResumeParser {
  parse(rawText: string): ParsedResume {
    const cleanText = rawText.toLowerCase();
    
    // Very basic parsing for MVP
    const skills: string[] = [];
    
    skillsData.skills.forEach(skill => {
      if (cleanText.includes(skill.toLowerCase())) {
        skills.push(skill);
      }
    });

    // Check for contact info using simple regex
    const emailMatch = rawText.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/);
    const phoneMatch = rawText.match(/(?:(?:\+?1\s*(?:[.-]\s*)?)?(?:\(\s*([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9])\s*\)|([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9]))\s*(?:[.-]\s*)?)?([2-9]1[02-9]|[2-9][02-9]1|[2-9][02-9]{2})\s*(?:[.-]\s*)?([0-9]{4})(?:\s*(?:#|x\.?|ext\.?|extension)\s*(\d+))?/i);
    const linkedinMatch = rawText.match(/(linkedin\.com\/in\/[a-zA-Z0-9_-]+)/i);
    const githubMatch = rawText.match(/(github\.com\/[a-zA-Z0-9_-]+)/i);

    return {
      personal_info: {
        email: emailMatch ? emailMatch[0] : undefined,
        phone: phoneMatch ? phoneMatch[0] : undefined,
        linkedin: linkedinMatch ? linkedinMatch[0] : undefined,
        github: githubMatch ? githubMatch[0] : undefined,
      },
      education: [], // To be implemented with NLP section detection
      experience: [], // To be implemented with NLP section detection
      projects: [],
      skills: skills,
      certifications: [],
      achievements: []
    };
  }
}
