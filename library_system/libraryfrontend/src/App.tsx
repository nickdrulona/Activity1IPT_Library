import React, { useState } from 'react';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import './App.css';

export interface Book {
  id?: number;
  title: string;
  author: string | number;
  library: string | number;
}

function App() {
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleDataChange = () => {
    setRefreshKey(prev => prev + 1);
    setEditingBook(null);
  };

  return (
    <div className="min-h-screen bg-indigo-50 pb-10 font-serif">

      {/* HEADER */}
      <header className="bg-indigo-950 px-8 mb-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between h-18 py-4">
          <div className="flex items-center gap-4">
            <span className="text-4xl">📚</span>
            <div>
              <div className="text-2xl font-bold text-white tracking-tight">
                Library<span className="text-indigo-400">Admin</span>
              </div>
              <div className="text-xs text-indigo-300 uppercase tracking-widest mt-0.5">
                Book Management System
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN GRID */}
      <main className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

        {/* FORM PANEL */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden">
          <div className="bg-indigo-50 border-b border-indigo-100 px-6 py-4 flex items-center gap-2">
            <span className="text-lg">{editingBook ? '✏️' : '➕'}</span>
            <h2 className="text-base font-bold text-indigo-950">
              {editingBook ? 'Edit Book' : 'Add New Book'}
            </h2>
          </div>
          <BookForm
            existingBook={editingBook}
            onSuccess={handleDataChange}
            onCancel={() => setEditingBook(null)}
          />
        </div>

        {/* LIST PANEL */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden">
          <div className="bg-indigo-50 border-b border-indigo-100 px-6 py-4 flex items-center gap-2">
            <span className="text-lg">📖</span>
            <h2 className="text-base font-bold text-indigo-950">Book Inventory</h2>
          </div>
          <BookList key={refreshKey} onEdit={setEditingBook} />
        </div>

      </main>
    </div>
  );
}

export default App;
