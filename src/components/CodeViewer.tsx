import { useState } from 'react';
import { Copy, Check, Star, Clock, Tag, Code2, Maximize2, Minimize2 } from 'lucide-react';
import { Snippet, LANGUAGE_COLORS } from '../lib/types';
import { highlightCode } from '../lib/syntax-highlight';
import { cn } from '../lib/utils';
import { format } from 'date-fns';
import { toast } from 'sonner';

interface CodeViewerProps {
  snippet: Snippet | null;
  onToggleFavorite: (id: string) => void;
}

export function CodeViewer({ snippet, onToggleFavorite }: CodeViewerProps) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  if (!snippet) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center">
          <Code2 className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">Select a snippet to view</p>
          <p className="text-muted-foreground/60 text-xs mt-1">Or create a new one</p>
        </div>
      </div>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      toast.success('Copied to clipboard!', {
        description: `${snippet.title} code copied`,
        duration: 2000,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy');
    }
  };

  const lineCount = snippet.code.split('\n').length;
  const highlighted = highlightCode(snippet.code, snippet.language);

  return (
    <div className={cn('flex-1 flex flex-col bg-background overflow-hidden', expanded && 'fixed inset-0 z-50')}>
      {/* Header */}
      <div className="border-b border-border px-6 py-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-lg font-semibold text-foreground truncate">{snippet.title}</h2>
              <button
                onClick={() => onToggleFavorite(snippet.id)}
                className="shrink-0 p-1 rounded hover:bg-accent transition-colors cursor-pointer"
              >
                <Star className={cn(
                  'w-4.5 h-4.5 transition-colors',
                  snippet.favorite ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground hover:text-yellow-400'
                )} />
              </button>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <span className={cn(
                'text-xs font-medium px-2 py-0.5 rounded border',
                LANGUAGE_COLORS[snippet.language]
              )}>
                {snippet.language}
              </span>

              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span className="text-xs">{format(snippet.createdAt, 'MMM d, yyyy')}</span>
              </div>

              <div className="flex items-center gap-1 text-muted-foreground">
                <Code2 className="w-3 h-3" />
                <span className="text-xs">{lineCount} lines</span>
              </div>
            </div>

            {snippet.tags.length > 0 && (
              <div className="flex items-center gap-1.5 mt-2.5 flex-wrap">
                <Tag className="w-3 h-3 text-muted-foreground" />
                {snippet.tags.map((tag) => (
                  <span key={tag} className="text-[11px] text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setExpanded(!expanded)}
              className="p-2 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              title={expanded ? 'Exit fullscreen' : 'Fullscreen'}
            >
              {expanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={handleCopy}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer',
                copied
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-primary/10 text-primary hover:bg-primary/20'
              )}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </div>

      {/* Code Block */}
      <div className="flex-1 overflow-auto">
        <div className="relative min-h-full">
          <div className="flex min-h-full">
            {/* Line numbers */}
            <div className="sticky left-0 select-none text-right pr-4 pl-4 py-4 border-r border-border bg-[hsl(220,20%,7%)] z-10">
              {Array.from({ length: lineCount }, (_, i) => (
                <div key={i} className="font-mono text-xs leading-6 text-muted-foreground/50">
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Code */}
            <pre className="flex-1 py-4 pl-4 pr-6 overflow-x-auto">
              <code
                className="font-mono text-xs leading-6 text-foreground"
                dangerouslySetInnerHTML={{ __html: highlighted }}
              />
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
