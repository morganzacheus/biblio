function OverallRating({
  averageRating = 0,
  ratingCount = 0
}) {
  return (
    <div className="mt-4 border-t border-stone-200 pt-4">

      <h4 className="text-sm font-medium">
        Overall Rating
      </h4>

      <div className="flex items-center gap-2 mt-2">

        <div className="flex gap-1" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className="relative inline-block text-2xl"
            >
              <span className="text-stone-300">★</span>

              <span
                className="absolute top-0 left-0
                           overflow-hidden text-yellow-500"
                style={{
                  width: `${
                    Math.max(
                      0,
                      Math.min(1, averageRating - star + 1)
                    ) * 100
                  }%`
                }}
              >
                ★
              </span>
            </span>
          ))}
        </div>

        <span className="text-sm font-semibold">
          {ratingCount > 0
            ? `${averageRating.toFixed(1)} / 5`
            : "Not yet rated"}
        </span>

      </div>

      <p className="text-xs text-stone-600 mt-2">
        {ratingCount} reader {ratingCount === 1 ? "rating" : "ratings"}
      </p>

    </div>
  );
}

export default OverallRating;
