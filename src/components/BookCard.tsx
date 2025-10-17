"use client";

interface Book {
  id: number;
  title: string;
  author: string;
  year: string;
}

interface Props {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (id: number) => void;
}

export default function BookCard({ book, onEdit, onDelete }: Props) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 transition hover:scale-105">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{book.title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{book.author}</p>
      <p className="text-gray-500 text-sm">Published: {book.year}</p>
      <div className="flex gap-3 mt-3">
        <button
          onClick={() => onEdit(book)}
          className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(book.id)}
          className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
