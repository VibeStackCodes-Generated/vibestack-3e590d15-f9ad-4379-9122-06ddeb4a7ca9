import { Search, Star, Trash2 } from 'lucide-react';
import { Snippet, LANGUAGE_COLORS } from '../lib/types';
import { cn } from '../lib/utils';
import { format } from 'date-fns';
import { Input } from './ui/input';

interface SnippetListProps {
  snippets: Snippet[];
  selectedId: string | null;
  searchQuery: string;
  onSearch: (q: string) => void;
  onSelect: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}

export function SnippetList({
  snippets,
  selectedId,
  searchQuery,
  onSearch,
  onSelect,
  onToggleFavorite,
  onDelete,
}: SnippetListProps) {
  return (
    <div className="w-80 h-full flex flex-col border-r border-border bg-card">
      <div className="p-3 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search snippets..."
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            className="pl-9 bg-secondary border-border text-sm h-9 placeholder:text-muted-foreground focus-visible:ring-primary/50"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {snippets.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground px-6">
            <Search className="w-10 h-10 mb-3 opacity-30" />
            <p className="text-sm font-medium">No snippets found</p>
            <p className="text-xs mt-1 text-center">Try a different search or category</p>
          </div>
        ) : (
          snippets.map((snippet) => (
            <button
              key={snippet.id}
              onClick={() => onSelect(snippet.id)}
              className={cn(
                'w-full text-left p-3.5 border-b border-border transition-colors cursor-pointer group',
                selectedId === snippet.id
                  ? 'bg-accent/80 border-l-2 border-l-primary'
                  : 'hover:bg-accent/40 border-l-2 border-l-transparent'
              )}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <h3 className="text-sm font-medium text-foreground truncate flex-1 leading-tight">
                  {snippet.title}
                </h3>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                  <span
                    onClick={(e) => { e.stopPropagation(); onToggleFavorite(snippet.id); }}
                    className="p-0.5 hover:text-yellow-400 transition-colors cursor-pointer"
                  >
                    <Star className={cn('w-3.5 h-3.5', snippet.favorite ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground')} />
                  </span>
                  <span
                    onClick={(e) => { e.stopPropagation(); onDelete(snippet.id); }}
                    className="p-0.5 hover:text-destructive transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-muted-foreground" />
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className={cn(
                  'text-[10px] font-medium px-1.5 py-0.5 rounded border',
                  LANGUAGE_COLORS[snippet.language]
                )}>
                  {snippet.language}
                </span>
                {snippet.favorite && (
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                )}
              </div>

              <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
                {snippet.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-[10px] text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">
                    #{tag}
                  </span>
                ))}
                {snippet.tags.length > 3 && (
                  <span className="text-[10px] text-muted-foreground">+{snippet.tags.length - 3}</span>
                )}
              </div>

              <p className="text-[10px] text-muted-foreground">
                {format(snippet.createdAt, 'MMM d, yyyy')}
              </p>
            </button>
          ))
        )}
      </div>

      <div className="p-2.5 border-t border-border">
        <p className="text-[10px] text-muted-foreground text-center">
          {snippets.length} snippet{snippets.length !== 1 ? 's' : ''}
        </p>
      </div>
    </div>
  );
}
