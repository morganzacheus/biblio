import MilestonePopover from "./MilestonePopover";
import { useState } from "react";

function ReadingCalendar({ milestones,
                        books,
                        clubId,
                        createMilestone }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const emptyDays = Array.from(
  { length: firstDayOfMonth },
  (_, index) => index
);
  const calendarDays = Array.from(
  { length: daysInMonth },
  (_, index) => index + 1
);
function previousMonth() {
  setCurrentDate(new Date(year, month - 1, 1));
  setSelectedDate(null);
}

function nextMonth() {
  setCurrentDate(new Date(year, month + 1, 1));
  setSelectedDate(null);
}

function goToToday() {
  setCurrentDate(new Date());
  setSelectedDate(null);
}
const selectedMilestones = milestones.filter(
  (milestone) => milestone.dueDate === selectedDate
);
  return (
    <section className="mt-8 relative">

      <div className="flex justify-end mt-4">
  <button
    type="button"
    onClick={goToToday}
    className="min-h-11 px-4 py-2 border border-green-900
               text-green-900 rounded-lg cursor-pointer
               hover:bg-green-100 transition-colors"
  >
    Today
  </button>
</div>

<div className="flex items-center justify-between gap-2 mt-4">

  <button
    type="button"
    onClick={previousMonth}
    aria-label="Previous month"
    className="min-w-11 min-h-11 border border-green-900
               text-green-900 rounded-lg cursor-pointer
               hover:bg-green-100 transition-colors"
  >
    ←
  </button>

  <h4 className="flex-1 text-center text-xl sm:text-2xl
                 font-serif font-semibold text-green-900">
    {currentDate.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric"
    })}
  </h4>

  <button
    type="button"
    onClick={nextMonth}
    aria-label="Next month"
    className="min-w-11 min-h-11 border border-green-900
               text-green-900 rounded-lg cursor-pointer
               hover:bg-green-100 transition-colors"
  >
    →
  </button>

</div>
      <div className="mt-4 grid grid-cols-7 gap-1">

  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
    (day) => (
      <div
        key={day}
        className="text-center text-sm font-semibold
                   text-green-900 py-3"
      >
        {day}
      </div>
    )
  )}

  {emptyDays.map((day) => (
    <div
      key={`empty-${day}`}
      className="min-h-16"
    />
  ))}

{calendarDays.map((day) => {
  const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const dayMilestones = milestones.filter(
    (milestone) => milestone.dueDate === dateString
  );

  const hasMilestones = dayMilestones.length > 0;
  const isSelected = selectedDate === dateString;

  return (
    <button
      key={day}
      type="button"
      onClick={() => setSelectedDate(
        isSelected ? null : dateString
      )}
      aria-expanded={isSelected}
      aria-label={`${dateString}, ${dayMilestones.length} scheduled milestones`}
      className={`min-h-16 border rounded-lg p-1 sm:p-2
        text-center cursor-pointer transition-colors
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-green-900
        ${isSelected
          ? "bg-green-900 text-white border-green-900"
          : hasMilestones
            ? "bg-[#EED37E] border-yellow-600 text-green-950"
            : "bg-white border-stone-300 hover:bg-green-100"
        }`}
    >
      {day}

      {hasMilestones && (
        <span className="block text-xs font-semibold mt-1">
          {dayMilestones.length}
          <span className="hidden sm:inline">
            {dayMilestones.length === 1
              ? " milestone"
              : " milestones"}
          </span>
        </span>
      )}
    </button>
  );
})}

</div>
<MilestonePopover
  key={selectedDate}
  selectedDate={selectedDate}
  milestones={selectedMilestones}
  books={books}
  clubId={clubId}
  createMilestone={createMilestone}
  onClose={() => setSelectedDate(null)}
/>
    </section>
  );
}

export default ReadingCalendar;