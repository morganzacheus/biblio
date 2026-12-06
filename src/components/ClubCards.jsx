function ClubCard({ club, onOpenClub }) {
  return (
    <article className="bg-white border border-stone-300
                        rounded-xl p-6 shadow-sm">

      <h3 className="text-xl font-semibold text-green-900">
        {club.name}
      </h3>

      <p className="text-stone-600 mt-2 break-words">
        {club.description || "No description provided."}
      </p>

      <div className="mt-4 border-t border-stone-200 pt-4">

        <p className="text-sm text-stone-600">
          Books: {club.books.length}
        </p>

        <p className="text-sm text-stone-600">
          Reading Milestones: {club.readingSchedule.length}
        </p>

      </div>
<button
  type="button"
  onClick={() => onOpenClub(club.id)}
  className="mt-4 w-full min-h-11 bg-green-900
             text-white rounded-lg px-4 py-3
             cursor-pointer hover:bg-green-800
             active:scale-95 transition-all
             focus-visible:outline-2
             focus-visible:outline-offset-2
             focus-visible:outline-green-900"
>
  Enter Club
</button>
    </article>
  );
}

export default ClubCard;