import React from "react";

function BookCard({ book }) {
  // Construct the cover image URL if available
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : null;

  return (
    <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition duration-300 ease-in-out flex flex-col items-center">
      {coverUrl ? (
        <img
          src={coverUrl}
          alt={book.title}
          className="w-full h-64 object-cover rounded-lg mb-3"
        />
      ) : (
        // Fallback when no cover image is available
        <div className="w-full h-64 bg-gradient-to-br from-gray-100 to-gray-300 flex flex-col items-center justify-center rounded-lg mb-3 text-gray-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 mb-2 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 6v12m6-6H6"
            />
          </svg>
          <p className="text-sm font-medium">No Cover Available</p>
        </div>
      )}

      <h3 className="font-semibold text-lg text-gray-800 text-center">
        {book.title}
      </h3>
      <p className="text-sm text-gray-600 text-center">
        {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
      </p>
      <p className="text-sm text-gray-500 text-center">
        {book.first_publish_year || "No Year"}
      </p>
    </div>
  );
}

export default BookCard;
