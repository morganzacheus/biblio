function UpcomingNotifications({ clubs }) {
    const today = new Date();
today.setHours(0, 0, 0, 0);

const upcomingMilestones = clubs.flatMap((club) =>
  club.readingSchedule.map((milestone) => ({
    ...milestone,
    clubName: club.name,
    bookTitle: club.books.find(
      (book) => book.key === milestone.bookKey
    )?.title || "Unknown Book",
  }))
)
.filter((milestone) =>
  new Date(milestone.dueDate + "T00:00:00") >= today
)
.sort((a, b) => a.dueDate.localeCompare(b.dueDate))
.slice(0, 3);
  return (
    <section className="bg-[#1B4031] text-white rounded-xl p-6">
      <h2 className="text-2xl font-serif">
        Upcoming Notifications
      </h2>

      <p className="text-green-100 text-sm mt-2">
        Stay connected with your reading communities.
      </p>
      <div className="mt-4 space-y-3">
  {upcomingMilestones.length === 0 ? (
    <p className="text-green-100 text-sm">
      You're all caught up! No upcoming reading milestones.
    </p>
  ) : (
    upcomingMilestones.map((milestone) => (
      <div
        key={milestone.id}
        className="flex items-center gap-4 bg-white/10 rounded-lg p-3"
      >
        <div className="bg-[#EED37E] text-[#1B4031] rounded-lg p-3 min-w-14 text-center shrink-0">
          <p className="text-xs uppercase">
            {new Date(
              milestone.dueDate + "T00:00:00"
            ).toLocaleDateString("en-US", {
              month: "short",
            })}
          </p>

          <p className="text-2xl font-semibold">
            {new Date(
              milestone.dueDate + "T00:00:00"
            ).getDate()}
          </p>
        </div>

        <div className="min-w-0 break-words">
          <p className="text-[#EED37E] text-xs">
            {milestone.clubName}
          </p>

          <h3 className="font-semibold">
            {milestone.title}
          </h3>

          <p className="text-green-100 text-sm">
            {milestone.bookTitle}
          </p>
        </div>
      </div>
    ))
  )}
</div>
    </section>
  );
}

export default UpcomingNotifications;