import { useState } from "react";
import BookCard from "../components/BookCard";

function Discover({ addToShelf, publicReviews, clubs, addToClubShelf }) {
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  async function searchBooks() {
    if (!search.trim()) return;

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(search)}&limit=20`
      );

      if (!response.ok) {
        throw new Error("Unable to retrieve books.");
      }

      const data = await response.json();

      console.log(data);
      setBooks(data.docs);
    } catch (error) {
      console.error(error);
    }
  }
    console.log("Discover clubs", clubs);
  return (
    <section className="p-8">
      <h2 className="text-3xl font-serif">Discover</h2>
      <p>Add to your TBR.</p>

      <form onSubmit={(event) => {
        event.preventDefault();searchBooks();
        }} className="flex flex-wrap gap-3 mt-6">
    <input
      type="search"
      aria-label="Search for books"
      placeholder="Search by title or author..."
      value={search}
      onChange={(event) => setSearch(event.target.value)}
      className="border border-stone-400 rounded-lg p-3 bg-white"/>
    

  <button
    type="submit"
    className="bg-green-900 text-white px-6 py-3
               rounded-lg cursor-pointer
               hover:bg-green-800 active:scale-95
               transition-all duration-150"
  >
    Search
  </button>
</form>
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    {books.map((book) => (
<BookCard
  key={book.key}
  book={book}
  addToShelf={addToShelf}
  publicReviews={publicReviews}
  clubs={clubs}
  addToClubShelf={addToClubShelf}
/>
  ))}
    </div>
</section>
  );
}

export default Discover;