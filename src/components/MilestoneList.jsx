function MilestoneList({ milestones, books }) {
  const sortedMilestones = [...milestones].sort(
    (a, b) => a.dueDate.localeCompare(b.dueDate)
  );
return (
  <section className="mt-8">

    <h3 className="text-xl font-semibold">
      Scheduled Milestones
    </h3>

    {sortedMilestones.length === 0 ? (
      <p className="mt-4 text-stone-600">
        No reading milestones have been scheduled yet.
      </p>
    ) : (
      <div className="mt-4 space-y-4">

        {sortedMilestones.map((milestone) => {
          const book = books.find(
            (book) => book.key === milestone.bookKey
          );

          return (
            <article
              key={milestone.id}
              className="bg-white border border-stone-300
                         rounded-xl p-5 shadow-sm"
            >

              <h4 className="text-lg font-semibold">
                {milestone.title}
              </h4>

              <p className="text-stone-600">
                {book?.title || "Book no longer on shelf"}
              </p>

              <p className="text-sm text-green-900 mt-2">
                Due: {new Date(
                  milestone.dueDate + "T00:00:00"
                ).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric"
                })}
              </p>

              {milestone.notes && (
                <div className="mt-4 border-t
                                border-stone-200 pt-3">

                  <h5 className="text-sm font-semibold">
                    Discussion Notes
                  </h5>

                  <p className="text-stone-600 mt-1">
                    {milestone.notes}
                  </p>

                </div>
              )}

            </article>
          );
        })}

      </div>
    )}

  </section>
);

}

export default MilestoneList;