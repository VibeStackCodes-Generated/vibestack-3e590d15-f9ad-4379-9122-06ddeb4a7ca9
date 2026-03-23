import { useState, useCallback, useMemo } from 'react';
import { Snippet, Language } from '../lib/types';
import { seedSnippets } from '../lib/seed-data';

const STORAGE_KEY = 'snipvault-snippets';

function loadSnippets(): Snippet[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((s: any) => ({
        ...s,
        createdAt: new Date(s.createdAt),
        updatedAt: new Date(s.updatedAt),
      }));
    }
  } catch (e) {
    console.error('Failed to load snippets:', e);
  }
  return seedSnippets;
}

function saveSnippets(snippets: Snippet[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(snippets));
}

export function useSnippets() {
  const [snippets, setSnippets] = useState<Snippet[]>(loadSnippets);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSnippetId, setSelectedSnippetId] = useState<string | null>(snippets[0]?.id || null);

  const updateSnippets = useCallback((updater: (prev: Snippet[]) => Snippet[]) => {
    setSnippets(prev => {
      const next = updater(prev);
      saveSnippets(next);
      return next;
    });
  }, []);

  const addSnippet = useCallback((snippet: Omit<Snippet, 'id' | 'createdAt' | 'updatedAt' | 'favorite'>) => {
    const newSnippet: Snippet = {
      ...snippet,
      id: Date.now().toString() + Math.random().toString(36).slice(2, 7),
      createdAt: new Date(),
      updatedAt: new Date(),
      favorite: false,
    };
    updateSnippets(prev => [newSnippet, ...prev]);
    setSelectedSnippetId(newSnippet.id);
    return newSnippet;
  }, [updateSnippets]);

  const deleteSnippet = useCallback((id: string) => {
    updateSnippets(prev => prev.filter(s => s.id !== id));
    setSelectedSnippetId(prev => prev === id ? null : prev);
  }, [updateSnippets]);

  const toggleFavorite = useCallback((id: string) => {
    updateSnippets(prev =>
      prev.map(s => s.id === id ? { ...s, favorite: !s.favorite, updatedAt: new Date() } : s)
    );
  }, [updateSnippets]);

  const filteredSnippets = useMemo(() => {
    let result = snippets;

    if (selectedCategory === 'favorites') {
      result = result.filter(s => s.favorite);
    } else if (selectedCategory !== 'all') {
      result = result.filter(s => s.language === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(s =>
        s.title.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.tags.some(t => t.toLowerCase().includes(q)) ||
        s.language.toLowerCase().includes(q)
      );
    }

    return result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }, [snippets, selectedCategory, searchQuery]);

  const selectedSnippet = useMemo(
    () => snippets.find(s => s.id === selectedSnippetId) || null,
    [snippets, selectedSnippetId]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: snippets.length, favorites: snippets.filter(s => s.favorite).length };
    snippets.forEach(s => {
      counts[s.language] = (counts[s.language] || 0) + 1;
    });
    return counts;
  }, [snippets]);

  return {
    snippets: filteredSnippets,
    allSnippets: snippets,
    selectedSnippet,
    selectedCategory,
    searchQuery,
    categoryCounts,
    setSelectedCategory,
    setSearchQuery,
    setSelectedSnippetId,
    addSnippet,
    deleteSnippet,
    toggleFavorite,
  };
}
