export interface Topic {
  topic_id: string;
  topic_name: string;
  category: string;
  description: string;
  prompt: string;
  main_ideas: string[];
  evidence: string[];
  opening_sample: string;
  conclusion_sample: string;
  outline_sample: string;
  outline_fill: string;
  keywords: string[];
  quick_tips: string[];
  common_mistakes: string[];
  ai_feedback_suggestions: string[];
  sample_paragraph_200_words: string;
  sample_outline_student_friendly: string;
}

export interface FeedbackTemplate {
  feedback_id: string;
  error_type: string;
  title: string;
  feedback_text: string;
  suggestion: string;
}

export type WritingStatus = 'da_luu' | 'da_nhan_xet' | 'da_viet_lai';

export interface AIFeedback {
  general: string;
  relevance: string;
  structure: string;
  evidence: string;
  expression: string;
  suggestions: string;
}

export interface UserWriting {
  writing_id: string;
  student_name: string;
  topic_id: string;
  topic_name: string;
  outline_text: string;
  essay_text: string;
  revised_essay_text?: string;
  revision_note?: string;
  status: WritingStatus;
  ai_feedback?: AIFeedback;
  created_at: string;
  updated_at: string;
}
