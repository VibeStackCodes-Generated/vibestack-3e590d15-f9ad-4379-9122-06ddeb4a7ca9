import { Menu, ArrowLeft, Plus } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES } from '../lib/types';
import { cn } from '../lib/utils';
import { Layers, Star, Braces, Code, Paintbrush, Database, Terminal } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  layers: Layers,
  star: Star,
  braces: Braces,
  code: Code,
  paintbrush: Paintbrush,
  database: Database,
  terminal: Terminal,
};

interface MobileSidebarProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
  categoryCounts: Record<string, number>;
  onAddSnippet: () => void;
  mobileView: 'list' | 'viewer';
  onBack: () => void;
}

export function MobileSidebar({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
  onAddSnippet,
  mobileView,
  onBack,
}: MobileSidebarProps) {
  const [open, setOpen] = useState(false);

  const handleSelectCategory = (id: string) => {
    onSelectCategory(id);
    setOpen(false);
  };

  return (
    <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-card border-b border-border">
      <div className="flex items-center justify-between px-3 h-12">
        <div className="flex items-center gap-2">
          {mobileView === 'viewer' ? (
            <button onClick={onBack} className="p-1.5 rounded-lg hover:bg-accent cursor-pointer">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
          ) : (
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button className="p-1.5 rounded-lg hover:bg-accent cursor-pointer">
                  <Menu className="w-5 h-5 text-foreground" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 bg-[hsl(220,20%,7%)] border-border p-0">
                <SheetHeader className="p-5 pb-3">
                  <SheetTitle className="text-foreground flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Code className="w-4.5 h-4.5 text-primary" />
                    </div>
                    SnipVault
                  </SheetTitle>
                </SheetHeader>

                <div className="px-3 mb-3">
                  <button
                    onClick={() => { onAddSnippet(); setOpen(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    New Snippet
                  </button>
                </div>

                <nav className="px-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground px-3 mb-1.5">Library</p>
                  {CATEGORIES.slice(0, 2).map((cat) => {
                    const Icon = ICON_MAP[cat.icon];
                    const isActive = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => handleSelectCategory(cat.id)}
                        className={cn(
                          'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all cursor-pointer',
                          isActive ? 'bg-accent text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                        )}
                      >
                        <Icon className={cn('w-4 h-4', cat.color)} />
                        <span className="flex-1 text-left">{cat.label}</span>
                        <span className="text-xs tabular-nums">{categoryCounts[cat.id] || 0}</span>
                      </button>
                    );
                  })}

                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground px-3 mb-1.5 mt-4">Languages</p>
                  {CATEGORIES.slice(2).map((cat) => {
                    const Icon = ICON_MAP[cat.icon];
                    const isActive = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => handleSelectCategory(cat.id)}
                        className={cn(
                          'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all cursor-pointer',
                          isActive ? 'bg-accent text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                        )}
                      >
                        <Icon className={cn('w-4 h-4', cat.color)} />
                        <span className="flex-1 text-left">{cat.label}</span>
                        <span className="text-xs tabular-nums">{categoryCounts[cat.id] || 0}</span>
                      </button>
                    );
                  })}
                </nav>
              </SheetContent>
            </Sheet>
          )}

          <h1 className="text-sm font-semibold text-foreground">SnipVault</h1>
        </div>

        <button
          onClick={onAddSnippet}
          className="p-1.5 rounded-lg hover:bg-accent cursor-pointer"
        >
          <Plus className="w-5 h-5 text-primary" />
        </button>
      </div>
    </div>
  );
}
