"use client";
import { useState, useEffect } from "react";

interface Book {
  id: number;
  title: string;
  author: string;
  year: string;
}

interface Props {
  onSubmit: (book: Book) => void;
  editingBook: Book | null;
}

export default function BookForm({ onSubmit, editingBook }: Props) {
  const [book, setBook] = useState<Book>({ id: 0, title: "", author: "", year: "" });

  useEffect(() => {
    if (editingBook) setBook(editingBook);
  }, [editingBook]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!book.title || !book.author) return;
    onSubmit(book);
    setBook({ id: 0, title: "", author: "", year: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-100 dark:bg-gray-900 p-5 rounded-xl shadow-md space-y-3">
      <input
        name="title"
        placeholder="Book Title"
        value={book.title}
        onChange={handleChange}
        className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />
      <input
        name="author"
        placeholder="Author"
        value={book.author}
        onChange={handleChange}
        className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />
      <input
        name="year"
        placeholder="Year"
        value={book.year}
        onChange={handleChange}
        className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />
      <button
        type="submit"
        className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
      >
        {editingBook ? "Update Book" : "Add Book"}
      </button>
    </form>
  );
}
