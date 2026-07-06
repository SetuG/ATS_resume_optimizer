import { AnalysisResponse } from '../types';
import { PdfParser } from '../parsers/pdf.parser';
import { DocxParser } from '../parsers/docx.parser';
import { ResumeParser } from '../parsers/resume.parser';
import { JdParser } from '../parsers/jd.parser';
import { AtsChecker } from '../analyzers/ats-checker';
import { KeywordMatcher } from '../analyzers/keyword-matcher';
import { SkillsAnalyzer } from '../analyzers/skills-analyzer';
import { SectionAnalyzer } from '../analyzers/section-analyzer';
import { FormattingAnalyzer } from '../analyzers/formatting';
import { RecommendationsEngine } from '../analyzers/recommendations';
import { ScoringEngine } from '../analyzers/scoring';

export class AnalysisService {
  private pdfParser = new PdfParser();
  private docxParser = new DocxParser();
  private resumeParser = new ResumeParser();
  private jdParser = new JdParser();
  
  private atsChecker = new AtsChecker();
  private keywordMatcher = new KeywordMatcher();
  private skillsAnalyzer = new SkillsAnalyzer();
  private sectionAnalyzer = new SectionAnalyzer();
  private formattingAnalyzer = new FormattingAnalyzer();
  private recommendationsEngine = new RecommendationsEngine();
  private scoringEngine = new ScoringEngine();

  async analyze(resumeFile: Express.Multer.File, jdText: string): Promise<AnalysisResponse> {
    let rawText = '';

    if (resumeFile.mimetype === 'application/pdf') {
      rawText = await this.pdfParser.parse(resumeFile.buffer);
    } else if (resumeFile.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      rawText = await this.docxParser.parse(resumeFile.buffer);
    } else {
      throw new Error('Unsupported file format. Only PDF and DOCX are supported.');
    }

    const parsedResume = this.resumeParser.parse(rawText);
    const parsedJd = this.jdParser.parse(jdText);

    const { matchedSkills, missingSkills } = this.skillsAnalyzer.analyze(parsedResume.skills, parsedJd.skills);
    
    const ats_score = this.atsChecker.check(parsedResume);
    const keyword_score = this.keywordMatcher.match(rawText, jdText);
    const section_score = this.sectionAnalyzer.analyze(parsedResume);
    const format_score = this.formattingAnalyzer.analyze(rawText);
    
    const overall_score = this.scoringEngine.calculate(ats_score, keyword_score, section_score, format_score);
    const recommendations = this.recommendationsEngine.generate(missingSkills, ats_score, keyword_score);

    return {
      overall_score,
      ats_score,
      keyword_score,
      section_score,
      format_score,
      matched_skills: matchedSkills,
      missing_skills: missingSkills,
      recommendations
    };
  }
}
