"use client";
import { useState } from "react";
import BookCard from "../components/BookCard";
import BookForm from "../components/BookForm";

interface Book {
  id: number;
  title: string;
  author: string;
  year: string;
}

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const handleAddOrUpdate = (book: Book) => {
    if (book.id === 0) {
      const newBook = { ...book, id: Date.now() };
      setBooks([...books, newBook]);
    } else {
      setBooks(books.map(b => (b.id === book.id ? book : b)));
      setEditingBook(null);
    }
  };

  const handleDelete = (id: number) => {
    setBooks(books.filter(b => b.id !== id));
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-800 p-10">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
        📚 My Book Collection
      </h1>

      <div className="max-w-lg mx-auto mb-10">
        <BookForm onSubmit={handleAddOrUpdate} editingBook={editingBook} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {books.length === 0 ? (
          <p className="text-center text-gray-600 dark:text-gray-400">No books yet. Add one above!</p>
        ) : (
          books.map(book => (
            <BookCard key={book.id} book={book} onEdit={handleEdit} onDelete={handleDelete} />
          ))
        )}
      </div>
    </div>
  );
}
