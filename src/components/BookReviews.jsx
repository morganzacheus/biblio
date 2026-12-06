import { useState } from "react";

function BookReview({ review = "", 
    onReviewChange, 
    isReviewPublic = false,
    onVisibilityChange
}) {
  const [draft, setDraft] = useState(review);
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="mt-4">

      <h4 className="text-sm font-medium mb-2">
        My Review
      </h4>

      {isEditing ? (
        <div>
          <textarea
            aria-label="Write your book review"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="What did you think of this book?"
            className="w-full border border-stone-400
                       rounded-lg p-3 min-h-32 bg-white"
          />

          <button
            type="button"
            onClick={() => {
              onReviewChange(draft.trim());
              setIsEditing(false);
            }}
            className="w-full min-h-11 mt-2 bg-green-900
                       text-white rounded-lg cursor-pointer
                       hover:bg-green-800"
          >
            Save Review
          </button>
        </div>
      ) : (
        <div>
          <p className="text-sm text-stone-600
                        whitespace-pre-wrap break-words">
            {review || "You haven't reviewed this book yet."}
          </p>

          <button
            type="button"
            onClick={() => {
              setDraft(review);
              setIsEditing(true);
            }}
            className="w-full min-h-11 mt-2 border
                       border-green-900 text-green-900
                       rounded-lg cursor-pointer
                       hover:bg-green-100"
          >
            {review ? "Edit Review" : "Write Review"}
          </button>
        <div className="mt-4">
  <label className="block text-sm font-medium mb-2">
    Review Visibility

    <select
      value={isReviewPublic ? "public" : "private"}
      onChange={(event) =>
        onVisibilityChange(event.target.value === "public")
      }
      className="w-full min-h-11 mt-2 border
                 border-stone-400 rounded-lg p-3
                 bg-white cursor-pointer"
    >
      <option value="private">Private</option>
      <option value="public">Public</option>
    </select>
  </label>

  <p className="text-xs text-stone-600 mt-2">
    {isReviewPublic
      ? "Your rating and review are marked as public."
      : "Your rating and review are private."}
  </p>
</div>
        </div>
      )}

    </div>
  );
}

export default BookReview