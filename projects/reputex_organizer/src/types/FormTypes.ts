export interface FormQuestion {
  id: string;
  type: 'short-text' | 'paragraph' | 'multiple-choice' | 'checkboxes' | 'file-upload';
  question: string;
  required: boolean;
  options?: string[];
  conditionalLogic?: {
    dependsOn: string; // ID of the question this depends on
    showWhen: string | string[]; // Value(s) that trigger showing this question
  };
}

export interface FormTemplate {
  id: string;
  name: string;
  description: string;
  questions: FormQuestion[];
  createdAt: string;
  category: 'hackathon' | 'workshop' | 'conference' | 'custom';
}

export interface Applicant {
  id: string;
  name: string;
  email: string;
  status: 'pending' | 'approved' | 'denied';
  reputation: number;
  answers: Record<string, any>;
  appliedAt: string;
  profileImage?: string;
  skills?: string[];
  experience?: string;
}

export interface ApplicantFilters {
  status: 'all' | 'pending' | 'approved' | 'denied';
  reputation: { min: number; max: number };
  searchTerm: string;
  questionFilters: Record<string, string | string[]>;
  sortBy: 'name' | 'reputation' | 'appliedAt' | 'status';
  sortOrder: 'asc' | 'desc';
}