import { useState } from "react";
import MilestoneList from "./MilestoneList";
import ReadingCalendar from "./ReadingCalendar";

function ReadingSchedule({ club, createMilestone }) {
  const [view, setView] = useState("Calendar");

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold">
        Reading Schedule
      </h2>

      <p className="text-stone-600 mt-2">
        Keep your reading community on track.
      </p>

      <div className="flex flex-wrap gap-2 mt-4">
        {["Calendar", "List"].map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={view === option}
            onClick={() => setView(option)}
            className={`min-h-11 px-4 py-2 rounded-lg
              border cursor-pointer transition-colors
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-green-900
              ${view === option
                ? "bg-green-900 text-white border-green-900"
                : "bg-white text-green-900 border-stone-300 hover:bg-green-100"
              }`}
          >
            {option} View
          </button>
        ))}
      </div>

      {club.books.length === 0 && (
        <p className="mt-4 text-stone-600">
          Add books to your Club Shelf to create
          reading milestones.
        </p>
      )}

      {view === "Calendar" && (
        <ReadingCalendar
          milestones={club.readingSchedule}
          books={club.books}
          clubId={club.id}
          createMilestone={createMilestone}
        />
      )}

      {view === "List" && (
        <MilestoneList
          milestones={club.readingSchedule}
          books={club.books}
        />
      )}
    </section>
  );
}

export default ReadingSchedule;