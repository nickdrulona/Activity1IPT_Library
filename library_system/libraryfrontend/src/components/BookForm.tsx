import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Book } from '../App';

interface Props {
  existingBook: Book | null;
  onSuccess: () => void;
  onCancel: () => void;
}

const BookForm: React.FC<Props> = ({ existingBook, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    library: '',
  });

  useEffect(() => {
    if (existingBook) {
      setFormData({
        title: existingBook.title,
        author: String(existingBook.author),
        library: String(existingBook.library),
      });
    } else {
      setFormData({ title: '', author: '', library: '' });
    }
  }, [existingBook]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        title: formData.title,
        author: Number(formData.author),
        library: Number(formData.library),
      };
      if (existingBook?.id) {
        await api.put(`/api/books/${existingBook.id}/`, payload);
      } else {
        await api.post('/api/books/', payload);
      }
      onSuccess();
      setFormData({ title: '', author: '', library: '' });
    } catch (err) {
      console.error(err);
      alert('Error saving book. Check console for CORS or Serializer issues.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-1">

      {/* Title */}
      <label className="text-xs font-semibold text-indigo-500 uppercase tracking-widest mt-3 mb-1">
        Book Title
      </label>
      <input
        type="text"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        placeholder="e.g. Clean Code"
        required
        className="w-full px-4 py-2.5 rounded-lg border border-indigo-100 text-sm text-indigo-950 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
      />

      {/* Author ID */}
      <label className="text-xs font-semibold text-indigo-500 uppercase tracking-widest mt-3 mb-1">
        Author ID
      </label>
      <input
        type="number"
        value={formData.author}
        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
        placeholder="e.g. 17"
        required
        className="w-full px-4 py-2.5 rounded-lg border border-indigo-100 text-sm text-indigo-950 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
      />

      {/* Library ID */}
      <label className="text-xs font-semibold text-indigo-500 uppercase tracking-widest mt-3 mb-1">
        Library ID
      </label>
      <input
        type="number"
        value={formData.library}
        onChange={(e) => setFormData({ ...formData, library: e.target.value })}
        placeholder="e.g. 1"
        required
        className="w-full px-4 py-2.5 rounded-lg border border-indigo-100 text-sm text-indigo-950 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
      />

      {/* Buttons */}
      <div className="flex gap-3 mt-6">
        <button
          type="submit"
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 rounded-lg transition"
        >
          {existingBook ? 'Save Changes' : 'Add to Library'}
        </button>
        {existingBook && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 border border-indigo-200 text-indigo-500 hover:bg-indigo-50 text-sm font-semibold rounded-lg transition"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default BookForm;