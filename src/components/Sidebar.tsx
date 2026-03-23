import { Layers, Star, Braces, Code, Paintbrush, Database, Terminal, Plus } from 'lucide-react';
import { CATEGORIES } from '../lib/types';
import { cn } from '../lib/utils';

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  layers: Layers,
  star: Star,
  braces: Braces,
  code: Code,
  paintbrush: Paintbrush,
  database: Database,
  terminal: Terminal,
};

interface SidebarProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
  categoryCounts: Record<string, number>;
  onAddSnippet: () => void;
}

export function Sidebar({ selectedCategory, onSelectCategory, categoryCounts, onAddSnippet }: SidebarProps) {
  return (
    <aside className="w-64 h-full flex flex-col border-r border-border bg-[hsl(220,20%,7%)]">
      <div className="p-5 pb-3">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Code className="w-4.5 h-4.5 text-primary" />
          </div>
          <div>
            <h1 className="text-base font-semibold text-foreground tracking-tight">SnipVault</h1>
            <p className="text-[10px] text-muted-foreground -mt-0.5">Code Snippet Manager</p>
          </div>
        </div>
      </div>

      <div className="px-3 mb-2">
        <button
          onClick={onAddSnippet}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-sm font-medium transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          New Snippet
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-1">
        <div className="mb-3">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground px-3 mb-1.5">Library</p>
          {CATEGORIES.slice(0, 2).map((cat) => {
            const Icon = ICON_MAP[cat.icon];
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={cn(
                  'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all cursor-pointer',
                  isActive
                    ? 'bg-accent text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                )}
              >
                <Icon className={cn('w-4 h-4', cat.color)} />
                <span className="flex-1 text-left">{cat.label}</span>
                <span className={cn(
                  'text-xs tabular-nums min-w-[20px] text-center rounded-full px-1.5 py-0.5',
                  isActive ? 'bg-primary/20 text-primary' : 'text-muted-foreground'
                )}>
                  {categoryCounts[cat.id] || 0}
                </span>
              </button>
            );
          })}
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground px-3 mb-1.5">Languages</p>
          {CATEGORIES.slice(2).map((cat) => {
            const Icon = ICON_MAP[cat.icon];
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={cn(
                  'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all cursor-pointer',
                  isActive
                    ? 'bg-accent text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                )}
              >
                <Icon className={cn('w-4 h-4', cat.color)} />
                <span className="flex-1 text-left">{cat.label}</span>
                <span className={cn(
                  'text-xs tabular-nums min-w-[20px] text-center rounded-full px-1.5 py-0.5',
                  isActive ? 'bg-primary/20 text-primary' : 'text-muted-foreground'
                )}>
                  {categoryCounts[cat.id] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-border">
        <p className="text-[10px] text-muted-foreground text-center">
          {Object.values(categoryCounts).reduce((a, b) => a + b, 0) - (categoryCounts['all'] || 0) - (categoryCounts['favorites'] || 0)} snippets stored
        </p>
      </div>
    </aside>
  );
}
