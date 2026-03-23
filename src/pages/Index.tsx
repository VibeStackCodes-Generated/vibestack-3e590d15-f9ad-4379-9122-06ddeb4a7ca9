import { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { SnippetList } from '../components/SnippetList';
import { CodeViewer } from '../components/CodeViewer';
import { AddSnippetDialog } from '../components/AddSnippetDialog';
import { MobileSidebar } from '../components/MobileSidebar';
import { useSnippets } from '../hooks/useSnippets';

export default function Index() {
  const {
    snippets,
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
  } = useSnippets();

  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [mobileView, setMobileView] = useState<'list' | 'viewer'>('list');

  const handleSelectSnippet = (id: string) => {
    setSelectedSnippetId(id);
    setMobileView('viewer');
  };

  return (
    <div className="h-screen flex overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex">
        <Sidebar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          categoryCounts={categoryCounts}
          onAddSnippet={() => setAddDialogOpen(true)}
        />
      </div>

      {/* Mobile Header + Sidebar */}
      <MobileSidebar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        categoryCounts={categoryCounts}
        onAddSnippet={() => setAddDialogOpen(true)}
        mobileView={mobileView}
        onBack={() => setMobileView('list')}
      />

      {/* Snippet List */}
      <div className={`${mobileView === 'list' ? 'flex' : 'hidden'} lg:flex`}>
        <SnippetList
          snippets={snippets}
          selectedId={selectedSnippet?.id || null}
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
          onSelect={handleSelectSnippet}
          onToggleFavorite={toggleFavorite}
          onDelete={deleteSnippet}
        />
      </div>

      {/* Code Viewer */}
      <div className={`flex-1 ${mobileView === 'viewer' ? 'flex' : 'hidden'} lg:flex flex-col min-w-0`}>
        <CodeViewer
          snippet={selectedSnippet}
          onToggleFavorite={toggleFavorite}
        />
      </div>

      {/* Add Snippet Dialog */}
      <AddSnippetDialog
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        onAdd={addSnippet}
      />
    </div>
  );
}
