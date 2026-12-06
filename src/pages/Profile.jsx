import {useState, useEffect } from "react";
import BookCard from "../components/BookCard";
import StatCard from "../components/StatCard";

function Profile({ 
  personalShelf, 
  updateReadingStatus, 
  removeFromShelf, 
  updatePersonalRating, 
  updatePersonalReview,
  updateReviewVisibility, 
  selectedBookKey,
  setSelectedBookKey,
}) {
  const [filter, setFilter] = useState("All Books");
  const totalBooks = personalShelf.length;

  const wantToRead = personalShelf.filter(
    (book) => book.status === "Want to Read"
  ).length;

  const currentlyReading = personalShelf.filter(
    (book) => book.status === "Currently Reading"
  ).length;

  const finishedReading = personalShelf.filter(
    (book) => book.status === "Finished Reading"
  ).length;

  const filteredBooks =
  filter === "All Books"
    ? personalShelf
    : personalShelf.filter(
        (book) => book.status === filter
      );
  useEffect(() => {
  if (!selectedBookKey) return;

  const selectedBook = document.getElementById(
    `shelf-${selectedBookKey}`
  );

  if (selectedBook) {
    selectedBook.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "instant" : "smooth",
      block: "start",
    });

    setSelectedBookKey(null);
  }
}, [selectedBookKey, setSelectedBookKey]);
      return (
    <section className="p-6">

      <h1 className="text-3xl font-bold">
        Profile
      </h1>

      <h2 className="text-2xl font-semibold mt-6">
        My Shelf
      </h2>

      <p className="text-stone-600 mt-2">
        Your personal reading collection.
      </p>
<div className="flex flex-wrap gap-2 mt-4">

  {[
    "All Books",
    "Want to Read",
    "Currently Reading",
    "Finished Reading"
  ].map((category) => (

    <button
      key={category}
      type="button"
      aria-pressed={filter === category}
      onClick={() => setFilter(category)}
      className={`min-h-11 px-4 py-2 rounded-lg
        border cursor-pointer transition-colors
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-green-900
        ${filter === category
          ? "bg-green-900 text-white border-green-900"
          : "bg-white text-green-900 border-stone-300 hover:bg-green-100"
        }`}
    >
      {category}
    </button>

  ))}

</div>

     {personalShelf.length === 0 ? (

  <p className="mt-6 text-stone-500">
    Your shelf is currently empty.
    Discover a book to get started!
  </p>

) : filteredBooks.length === 0 ? (

  <p className="mt-6 text-stone-500">
    You don't have any books in this category yet.
  </p>

) : (

  <div className="mt-6 grid grid-cols-1
                  sm:grid-cols-2 lg:grid-cols-3
                  xl:grid-cols-4 gap-6">

    {filteredBooks.map((book) => (
      <div
    key={book.key}
    id={`shelf-${book.key}`}
      >
      <BookCard
        book={book}
        updateReadingStatus={updateReadingStatus}
        removeFromShelf={removeFromShelf}
        updatePersonalRating={updatePersonalRating}
        updatePersonalReview={updatePersonalReview}
        updateReviewVisibility={updateReviewVisibility}
      />
      </div>
    ))}

  </div>

)}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold mt-6">
          Reading Overview
        </h2>


        <div className="grid grid-cols-2 lg:grid-cols-4
                gap-4 mt-4">



          <StatCard
            label="Want to Read"
            value={wantToRead}
          />

          <StatCard
            label="Currently Reading"
            value={currentlyReading}
          />

          <StatCard
            label="Finished Reading"
            value={finishedReading}
          />
          <StatCard
            label="Total Books"
            value={totalBooks}
          />
        </div>
      </section>
    </section>
  );
}

export default Profile;