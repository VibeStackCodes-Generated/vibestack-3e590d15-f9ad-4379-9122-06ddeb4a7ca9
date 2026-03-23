export interface Snippet {
  id: string;
  title: string;
  language: Language;
  code: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  favorite: boolean;
}

export type Language = 'javascript' | 'python' | 'css' | 'sql' | 'shell';

export interface Category {
  id: Language | 'all' | 'favorites';
  label: string;
  icon: string;
  color: string;
}

export const CATEGORIES: Category[] = [
  { id: 'all', label: 'All Snippets', icon: 'layers', color: 'text-blue-400' },
  { id: 'favorites', label: 'Favorites', icon: 'star', color: 'text-yellow-400' },
  { id: 'javascript', label: 'JavaScript', icon: 'braces', color: 'text-yellow-300' },
  { id: 'python', label: 'Python', icon: 'code', color: 'text-green-400' },
  { id: 'css', label: 'CSS', icon: 'paintbrush', color: 'text-pink-400' },
  { id: 'sql', label: 'SQL', icon: 'database', color: 'text-orange-400' },
  { id: 'shell', label: 'Shell', icon: 'terminal', color: 'text-emerald-400' },
];

export const LANGUAGE_COLORS: Record<Language, string> = {
  javascript: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  python: 'bg-green-500/20 text-green-300 border-green-500/30',
  css: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
  sql: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  shell: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
};
