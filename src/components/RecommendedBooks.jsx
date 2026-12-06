import { useState, useEffect } from "react";

function RecommendedBooks({ onDiscover }) {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const recommendations = [
      "Pachinko Min Jin Lee",
      "The Vanishing Half Brit Bennett",
      "The Night Circus Erin Morgenstern",
      "The Secret History Donna Tartt",
      "Homegoing Yaa Gyasi",
      "The House on Mango Street Sandra Cisneros",
      "The Kite Runner Khaled Hosseini",
      "The Book Thief Markus Zusak"
    ];

    async function fetchRecommendations() {
      const results = [];

      for (const title of recommendations) {
        try {
          const response = await fetch(
            `https://openlibrary.org/search.json?q=${encodeURIComponent(title)}&limit=1`
          );

          if (!response.ok) {
            throw new Error("Unable to retrieve book.");
          }

          const data = await response.json();

          if (data.docs[0]) {
            results.push(data.docs[0]);
          }
        } catch (error) {
          console.error(error);
        }

        setBooks([...results]);

        await new Promise((resolve) =>
          setTimeout(resolve, 1100)
        );
      }

      setIsLoading(false);
    }

    fetchRecommendations();
  }, []);

  return (
    <section className="min-w-0">

      <h2 className="text-3xl font-serif text-[#1B4031]">
        Recommended Books
      </h2>

      <p className="text-[#56392F] mt-2">
        Make room for your next favorite story.
      </p>

      <div className="flex gap-6 overflow-x-auto mt-6 pb-4">

        {books.map((book) => (
          <article
            key={book.key}
            className="w-40 shrink-0 text-center"
          >

            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={`Cover of ${book.title}`}
                className="w-full h-60 object-contain rounded-md"
                loading="lazy"
              />
            ) : (
              <div className="h-60 bg-stone-200 rounded-md flex items-center justify-center">
                No cover available
              </div>
            )}

            <h3 className="font-semibold text-[#1B4031] mt-3">
              {book.title}
            </h3>

            <p className="text-sm text-[#56392F] mt-1">
              {book.author_name?.join(", ") || "Unknown Author"}
            </p>

          </article>
        ))}

      </div>

      {isLoading && (
        <p className="text-sm text-stone-500">
          Loading recommendations...
        </p>
      )}

      {!isLoading && books.length === 0 && (
        <p className="text-sm text-stone-500">
          Recommendations are currently unavailable.
        </p>
      )}

      <button
        type="button"
        onClick={onDiscover}
        className="w-full min-h-11 mt-4 bg-[#1B4031] text-white rounded-lg px-6 py-3 cursor-pointer hover:bg-green-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-900"
      >
        Discover More Books →
      </button>

    </section>
  );
}

export default RecommendedBooks;