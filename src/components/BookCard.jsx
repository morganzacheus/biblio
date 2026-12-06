import {useState} from "react";
import OverallRating from "./OverallRatings";
import BookReview from "./BookReviews";
import StarRating from "./StarRating";
function BookCard({ book, 
                    addToShelf, 
                    updateReadingStatus, 
                    removeFromShelf, 
                    updatePersonalRating,
                    updatePersonalReview,
                    updateReviewVisibility,
                    publicReviews = [], 
                    clubs = [],
                    addToClubShelf,
                    updateClubReadingStatus,
                    removeFromClubShelf,
                  }) {
  const bookRatings = publicReviews.filter(
  (review) =>
    review.key === book.key &&
    review.personalRating > 0
);

const ratingCount = bookRatings.length;

const averageRating =
  ratingCount > 0
    ? bookRatings.reduce(
        (total, review) => total + review.personalRating,
        0
      ) / ratingCount
    : 0;
const [showClubOptions, setShowClubOptions] = useState(false);
      
return (
    <article className="bg-white border border-stone-300
                        rounded-xl p-4 shadow-sm">

      {book.cover_i ? (
        <img
          src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
          alt={`Cover of ${book.title}`}
          className="w-full h-64 object-contain"
        />
      ) : (
        <div className="h-64 bg-stone-200 flex
                        items-center justify-center">
          No cover available
        </div>
      )}

      <h3 className="text-xl font-semibold mt-4">
        {book.title}
      </h3>

      <p className="text-stone-600">
        {book.author_name?.join(", ") || "Unknown author"}
      </p>

      <p className="text-sm text-stone-500">
        {book.first_publish_year || "Unknown publication year"}
      </p>
{addToShelf && (
  <OverallRating
    averageRating={averageRating}
    ratingCount={ratingCount}
  />
)}
{addToShelf && (
  <button
    type="button"
    disabled
    className="mt-3 w-full min-h-11 border
               border-green-900 text-green-900
               rounded-lg px-4 py-2
               disabled:opacity-60
               disabled:cursor-not-allowed"
  >
    See Reviews (Coming Soon)
  </button>
)}
    {addToShelf && (
      <button
        type="button"
        onClick={() => addToShelf(book)}
        className="mt-4 w-full min-h-11 bg-green-900
             text-white rounded-lg px-4 py-3
             cursor-pointer hover:bg-green-800
             active:scale-95 transition-all
             focus-visible:outline-2
             focus-visible:outline-offset-2
             focus-visible:outline-green-900"
>
  Add to Shelf 
</button>
    )}
{addToClubShelf && (
  <button
    type="button"
    aria-expanded={showClubOptions}
    onClick={() => setShowClubOptions(!showClubOptions)}
    className="mt-2 w-full min-h-11 border
               border-green-900 text-green-900
               rounded-lg px-4 py-3 cursor-pointer
               hover:bg-green-100 transition-colors
               focus-visible:outline-2
               focus-visible:outline-offset-2
               focus-visible:outline-green-900"
  >
    {showClubOptions ? "Close Club Selection" : "Add to Club Shelf"}
  </button>
)}
{addToClubShelf && showClubOptions && (
  <div className="mt-3 border border-stone-300
                  rounded-lg bg-stone-50 p-3">

    <h4 className="text-sm font-semibold mb-3">
      Choose a Book Club
    </h4>

    {clubs.length === 0 ? (

      <p className="text-sm text-stone-600">
        Create a book club on the Clubs page to get started.
      </p>

    ) : (

      clubs.map((club) => {
        const alreadyAdded = club.books.some(
          (item) => item.key === book.key
        );

        return (
          <div
            key={club.id}
            className="flex items-center justify-between
                       gap-3 py-2"
          >
            <span className="text-sm break-words min-w-0">
              {club.name}
            </span>

            <button
              type="button"
              disabled={alreadyAdded}
              onClick={() => addToClubShelf(club.id, book)}
              className="min-h-11 px-3 py-2 rounded-lg
                         border border-green-900
                         text-green-900 cursor-pointer
                         hover:bg-green-100
                         disabled:opacity-50
                         disabled:cursor-not-allowed
                         focus-visible:outline-2
                         focus-visible:outline-offset-2"
            >
              {alreadyAdded ? "Added ✓" : "Add"}
            </button>
          </div>
        );
      })

    )}

  </div>
)}
    {updateReadingStatus && (
  <div className="mt-4">

    <label
      htmlFor={`status-${book.key}`}
      className="block text-sm font-medium mb-2"
    >
      Reading Status
    </label>

    <select
      id={`status-${book.key}`}
      value={book.status}
      onChange={(event) =>
        updateReadingStatus(book.key, event.target.value)
      }
      className="w-full min-h-11 border border-stone-400
                 rounded-lg p-3 bg-white cursor-pointer"
    >
      <option value="Want to Read">
        Want to Read
      </option>

      <option value="Currently Reading">
        Currently Reading
      </option>

      <option value="Finished Reading">
        Finished Reading
      </option>
    </select>

  </div>
)}
{updateClubReadingStatus && (
  <div className="mt-4">

    <label
      htmlFor={`club-status-${book.key}`}
      className="block text-sm font-medium mb-2"
    >
      Club Reading Status
    </label>

    <select
      id={`club-status-${book.key}`}
      value={book.status}
      onChange={(event) =>
        updateClubReadingStatus(book.key, event.target.value)
      }
      className="w-full min-h-11 border border-stone-400
                 rounded-lg p-3 bg-white cursor-pointer"
    >
      <option value="Upcoming">
        Upcoming
      </option>

      <option value="Currently Reading">
        Currently Reading
      </option>

      <option value="Finished Reading">
        Finished Reading
      </option>
    </select>

  </div>
)}

{updatePersonalRating && (
  <StarRating
    rating={book.personalRating}
    onRatingChange={(newRating) =>
      updatePersonalRating(book.key, newRating)
    }
  />
)}

{updatePersonalReview && (
  <BookReview
    review={book.personalReview}
    isReviewPublic={book.isReviewPublic}
    onReviewChange={(newReview) =>
      updatePersonalReview(book.key, newReview)
    }
    onVisibilityChange={(newVisibility) =>
      updateReviewVisibility(book.key, newVisibility)
    }
    updateReviewVisibility={updateReviewVisibility}
  />
)}

{removeFromShelf && (
  <button
    type="button"
    onClick={() => removeFromShelf(book.key)}
    className="w-full min-h-11 mt-4 px-4 py-2
               border border-red-700 rounded-lg
               text-red-700 hover:bg-red-50
               cursor-pointer transition-colors
               focus-visible:outline-2
               focus-visible:outline-offset-2
               focus-visible:outline-red-700"
  >
    Remove from Shelf
  </button>
)}
{removeFromClubShelf && (
  <button
    type="button"
    onClick={() => removeFromClubShelf(book.key)}
    className="w-full min-h-11 mt-4 px-4 py-2
               border border-red-700 rounded-lg
               text-red-700 hover:bg-red-50
               cursor-pointer transition-colors
               focus-visible:outline-2
               focus-visible:outline-offset-2
               focus-visible:outline-red-700"
  >
    Remove from Club Shelf
  </button>
)}
    </article>
  );
}

export default BookCard;