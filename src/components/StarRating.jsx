function StarRating({ rating = 0, onRatingChange }) {
  return (
    <div className="mt-4">

      <label className="block text-sm font-medium mb-2">
        My Rating

        <div className="flex gap-1 mt-2" aria-hidden="true">

          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className="relative inline-block text-3xl"
            >
              <span className="text-stone-300">★</span>

              <span
                className="absolute top-0 left-0
                           overflow-hidden text-yellow-500"
                style={{
                  width: `${Math.max(
                    0,
                    Math.min(1, rating - star + 1)
                  ) * 100}%`
                }}
              >
                ★
              </span>
            </span>
          ))}

        </div>

        <input
          type="range"
          min="0"
          max="5"
          step="0.5"
          value={rating}
          onChange={(event) =>
            onRatingChange(Number(event.target.value))
          }
          className="w-full min-h-11 accent-green-900
                     cursor-pointer"
          aria-valuetext={
            rating === 0
              ? "Not yet rated"
              : `${rating} out of 5 stars`
          }
        />

      </label>

      <p className="text-sm text-stone-600">
        {rating === 0
          ? "Not yet rated"
          : `${rating} out of 5 stars`}
      </p>

      {rating > 0 && (
        <button
          type="button"
          onClick={() => onRatingChange(0)}
          className="text-sm text-stone-600 min-h-11
                     underline cursor-pointer
                     hover:text-green-900"
        >
          Clear Rating
        </button>
      )}

    </div>
  );
}

export default StarRating;