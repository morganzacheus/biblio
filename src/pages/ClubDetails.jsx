import ReadingSchedule from "../components/ReadingSchedule";
import { useState } from "react";
import BookCard from "../components/BookCard";
import StatCard from "../components/StatCard";

function ClubDetails({ club, 
                    onBack,
                    updateClubReadingStatus,
                    removeFromClubShelf,
                    createMilestone })                 
{          
    console.log("ClubDetails:", typeof createMilestone);          
const [filter, setFilter] = useState("All Books");
const filteredBooks =
  filter === "All Books"
    ? club.books
    : club.books.filter((book) => book.status === filter);
const totalBooks = club.books.length;

const upcomingBooks = club.books.filter(
  (book) => book.status === "Upcoming"
).length;

const currentlyReading = club.books.filter(
  (book) => book.status === "Currently Reading"
).length;

const finishedReading = club.books.filter(
  (book) => book.status === "Finished Reading"
).length;    
    return (
    <section className="p-6">

      <button
        type="button"
        onClick={onBack}
        className="min-h-11 text-green-900
                   hover:underline cursor-pointer"
      >
        ← Back to My Book Clubs
      </button>

      <h1 className="text-3xl font-bold mt-4">
        {club.name}
      </h1>

      <p className="text-stone-600 mt-2">
        {club.description || "No description provided."}
      </p>

<section className="mt-8">
  <h2 className="text-2xl font-semibold">
    Club Shelf
  </h2>

  <p className="text-stone-600 mt-2">
    Your club's shared reading collection.
  </p>
  <div className="flex flex-wrap gap-2 mt-4">
  {[
    "All Books",
    "Upcoming",
    "Currently Reading",
    "Finished Reading"
  ].map((category) => (
    <button
      key={category}
      type="button"
      aria-pressed={filter === category}
      onClick={() => setFilter(category)}
      className={`min-h-11 px-4 py-2 rounded-lg border
                  cursor-pointer transition-colors
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-green-900
        ${
          filter === category
            ? "bg-green-900 text-white border-green-900"
            : "bg-white text-green-900 border-stone-300 hover:bg-green-100"
        }`}
    >
      {category}
    </button>
  ))}
</div>

  {club.books.length === 0 ? (

  <p className="mt-4 text-stone-600">
    Your club shelf is currently empty.
    Visit Discover to add books!
  </p>

) : filteredBooks.length === 0 ? (

  <p className="mt-4 text-stone-600">
    Your club doesn't have any books in this category yet.
  </p>

) : (

    <div className="mt-6 grid grid-cols-1
                    sm:grid-cols-2 lg:grid-cols-3
                    xl:grid-cols-4 gap-6">

      {filteredBooks.map((book) => (
        <BookCard
          key={book.key}
          book={book}
          updateClubReadingStatus={(bookKey, newStatus) =>
    updateClubReadingStatus(club.id, bookKey, newStatus) }
          removeFromClubShelf={(bookKey) =>
    removeFromClubShelf(club.id, bookKey) } 
        />
      ))}

    </div>

  )}
</section>

        <ReadingSchedule
          club={club}
          createMilestone={createMilestone}
        />
<section className="mt-10">

  <h2 className="text-2xl font-semibold">
    Club Reading Overview
  </h2>

  <div className="grid grid-cols-2
                  lg:grid-cols-4 gap-4 mt-4">

    <StatCard
      label="Upcoming"
      value={upcomingBooks}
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

export default ClubDetails;