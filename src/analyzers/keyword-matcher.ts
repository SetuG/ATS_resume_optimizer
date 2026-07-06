import fuzzball from 'fuzzball';

export class KeywordMatcher {
  match(rawResumeText: string, jdText: string): number {
    // A simple fuzzy match between full texts for MVP. 
    // More advanced implementations would extract keywords and check frequencies.
    const ratio = fuzzball.token_set_ratio(rawResumeText, jdText);
    return ratio;
  }
}
