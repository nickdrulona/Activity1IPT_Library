import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Book } from '../App';

interface Props {
  onEdit: (book: Book) => void;
}

const BookList: React.FC<Props> = ({ onEdit }) => {
  const [books, setBooks] = useState<Book[]>([]);

  const fetchBooks = async () => {
    try {
      const res = await api.get('/api/books/');
      setBooks(res.data);
    } catch (err) {
      console.error('Error fetching books:', err);
    }
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await api.delete(`/api/books/${id}/`);
        setBooks(books.filter(b => b.id !== id));
      } catch (err) {
        alert('Error deleting book');
      }
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-indigo-50 border-b border-indigo-100">
            <th className="px-6 py-3 text-left text-xs font-bold text-indigo-500 uppercase tracking-widest">Title</th>
            <th className="px-6 py-3 text-left text-xs font-bold text-indigo-500 uppercase tracking-widest">Author ID</th>
            <th className="px-6 py-3 text-left text-xs font-bold text-indigo-500 uppercase tracking-widest">Library ID</th>
            <th className="px-6 py-3 text-left text-xs font-bold text-indigo-500 uppercase tracking-widest">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-6 py-12 text-center text-indigo-300 italic">
                No books found.
              </td>
            </tr>
          ) : (
            books.map((book) => (
              <tr key={book.id} className="border-b border-slate-100 hover:bg-indigo-50 transition">
                <td className="px-6 py-4 font-semibold text-indigo-950">{book.title}</td>
                <td className="px-6 py-4">
                  <span className="bg-violet-100 text-violet-700 text-xs font-bold px-3 py-1 rounded-full">
                    #{book.author}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="bg-violet-100 text-violet-700 text-xs font-bold px-3 py-1 rounded-full">
                    #{book.library}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit(book)}
                      className="bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-bold px-3 py-1.5 rounded-lg transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(book.id!)}
                      className="bg-red-100 hover:bg-red-200 text-red-700 text-xs font-bold px-3 py-1.5 rounded-lg transition"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BookList;