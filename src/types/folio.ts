export type SectionId = 'uni' | 'personal' | 'competitions' | 'motorbike' | 'archery';

export type SectionFilter = 'all' | 'uni' | 'personal' | 'competitions' | 'experience';

export type EntryState = 'Completed' | 'In Progress' | 'Awarded' | 'Logged';

export interface CommentItem {
  author: string;
  date: string;
  text: string;
}

export interface FolioEntry {
  id: string;
  section: SectionId;
  categoryLabel: string;
  title: string;
  period: string;
  year: string;
  state: EntryState;
  rating: number;
  rateNote: string;
  poster: string;
  youtubeUrl: string;
  describe: string;
  problem: string;
  solution: string;
  comments: CommentItem[];
}

export interface FilterState {
  section: SectionFilter;
  state: 'all' | EntryState;
  period: string;
  minRating: number;
  search: string;
}
