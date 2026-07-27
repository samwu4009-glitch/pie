export type PIERole = 'point' | 'illustration' | 'evidence' | 'transition';

export interface VocabularyItem {
  id: string;
  word: string;
  phonetic: string;
  pos: 'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase';
  cefrLevel: 'B2' | 'C1' | 'C2';
  definition: string;
  contextSentence: string;
  synonyms: string[];
  ieltsBandNote?: string;
  translation: string;
}

export interface CollocationItem {
  id: string;
  collocation: string;
  type: 'Adjective + Noun' | 'Verb + Noun' | 'Noun + Noun' | 'Adverb + Adjective' | 'Prepositional Phrase';
  explanation: string;
  exampleInPassage: string;
  ieltsUsageTip: string;
  translation: string;
}

export interface SentenceAnalysis {
  id: string;
  sentenceIndex: number;
  text: string;
  pieRole: PIERole;
  pieLabel: string;
  confidence: number;
  explanation: string;
  translation: string;
  vocabularyIds: string[];
  collocationIds: string[];
}

export interface ParagraphAnalysis {
  paragraphIndex: number;
  mainIdea: string;
  headingRecommendation: string;
  sentences: SentenceAnalysis[];
}

export interface QuestionPrediction {
  id: string;
  questionType: 'Matching Headings' | 'True / False / Not Given' | 'Summary Completion' | 'Multiple Choice' | 'Matching Information';
  description: string;
  targetSentenceIndices: number[];
  sampleQuestion: string;
}

export interface PassageAnalysisResult {
  title: string;
  topicCategory: string;
  wordCount: number;
  overallSummary: string;
  readabilityLevel: string; // e.g. "IELTS Band 8.0 - 8.5 (Academic)"
  paragraphs: ParagraphAnalysis[];
  vocabulary: VocabularyItem[];
  collocations: CollocationItem[];
  predictedQuestions: QuestionPrediction[];
}

export interface SamplePassage {
  id: string;
  title: string;
  source: string;
  category: string;
  rawText: string;
  precomputedAnalysis: PassageAnalysisResult;
}
