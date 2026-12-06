function CurrentReads({ personalShelf, onViewShelf, openShelfBook}) {
  const currentBooks = personalShelf
    .filter((book) => book.status === "Currently Reading")
    .slice(0, 2);

  return (
    <section className="bg-white border border-stone-300 rounded-xl p-6">

      <h2 className="text-2xl font-serif text-[#1B4031]">
        Update Current Reads
      </h2>

      <p className="text-[#56392F] text-sm mt-2">
        Pick up where you left off.
      </p>

      {currentBooks.length === 0 ? (
        <p className="mt-6 text-stone-500 text-sm">
          You aren't currently reading any books.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-6 mt-6">
          {currentBooks.map((book) => (
            <article key={book.key} className="text-center min-w-0">

<button
  type="button"
  onClick={() => openShelfBook(book.key)}
  aria-label={`View ${book.title} on my shelf`}
  className="w-full rounded-md cursor-pointer hover:scale-105 active:scale-95 transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-900"
>
  {book.cover_i ? (
    <img
      src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
      alt={`Cover of ${book.title}`}
      className="w-full h-48 object-contain rounded-md"
    />
  ) : (
    <div className="h-48 bg-stone-200 rounded-md flex items-center justify-center">
      No cover available
    </div>
  )}
</button>

              <h3 className="font-semibold text-[#1B4031] mt-3">
                {book.title}
              </h3>

              <p className="text-sm text-[#56392F] mt-1">
                {book.author_name?.join(", ") || "Unknown Author"}
              </p>

            </article>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={onViewShelf}
        className="w-full min-h-11 mt-6 bg-[#1B4031] text-white rounded-lg px-6 py-3 cursor-pointer hover:bg-green-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-900"
      >
        View My Shelf →
      </button>

    </section>
  );
}

export default CurrentReads;