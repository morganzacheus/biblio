import{useState} from "react";
function MilestonePopover({
  selectedDate,
  milestones,
  books,
  onClose, 
  clubId,
  createMilestone,
}) {
const [isCreating, setIsCreating] = useState(false);
const [selectedBook, setSelectedBook] = useState("");
const [milestoneTitle, setMilestoneTitle] = useState("");
const [notes, setNotes] = useState("");
  if (!selectedDate) return null;
function handleCreateMilestone(event) {
  event.preventDefault();

  if (!selectedBook || !milestoneTitle.trim() || !selectedDate) {
    return;
  }
  createMilestone(
    clubId,
    selectedBook,
    milestoneTitle.trim(),
    selectedDate,
    notes.trim()
  );

  setSelectedBook("");
  setMilestoneTitle("");
  setNotes("");
  setIsCreating(false);
}
  return (
    <div className="absolute z-20 top-1/2 left-1/2
                    -translate-x-1/2 -translate-y-1/2
                    w-[90%] max-w-md max-h-80
                    overflow-y-auto bg-white
                    border border-stone-300
                    rounded-xl p-5 shadow-xl">

      <div className="flex items-center justify-between
                      gap-3 border-b border-stone-200 pb-3">

        <h4 className="text-xl font-serif font-semibold
                       text-green-900">
          {new Date(selectedDate + "T00:00:00")
            .toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric"
            })}
        </h4>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close milestone popover"
          className="min-w-11 min-h-11 text-2xl
                     text-stone-600 rounded-lg
                     cursor-pointer hover:bg-stone-100"
        >
          ×
        </button>

      </div>
<div className={`mt-4 space-y-4 ${isCreating ? "hidden" : ""}`}>

  {milestones.length === 0 ? (
    <p className="text-sm text-stone-600">
      No reading milestones scheduled for this date.
    </p>
  ) : (
    milestones.map((milestone) => {
      const book = books.find(
        (book) => book.key === milestone.bookKey
      );

      return (
        <article
          key={milestone.id}
          className="border-b border-stone-200
                     pb-4 last:border-b-0 last:pb-0"
        >
          <h5 className="font-semibold text-green-900">
            {milestone.title}
          </h5>

          <p className="text-sm text-stone-600">
            {book?.title || "Book no longer on shelf"}
          </p>

          {milestone.notes && (
            <div className="mt-3">
              <h6 className="text-sm font-semibold">
                Discussion Notes
              </h6>

              <p className="text-sm text-stone-600 mt-1">
                {milestone.notes}
              </p>
            </div>
          )}
        </article>
      );
    })
  )}

</div>
{!isCreating && (
  <button
    type="button"
    onClick={() => setIsCreating(true)}
    className="mt-4 w-full min-h-11 bg-green-900
               text-white rounded-lg px-4 py-3
               cursor-pointer hover:bg-green-800
               transition-colors"
  >
    Add Reading Goal
  </button>
)}
{isCreating && (
<form
  onSubmit={handleCreateMilestone}
  className="mt-4 space-y-4"
>

    <h5 className="text-lg font-semibold text-green-900">
      Create a Reading Milestone
    </h5>

    <div>
      <label htmlFor="popoverBook">Book</label>

      <select
        id="popoverBook"
        required
        value={selectedBook}
        onChange={(event) => setSelectedBook(event.target.value)}
        className="w-full min-h-11 border border-stone-400
                   rounded-lg p-3 mt-1 bg-white"
      >
        <option value="">Select a book</option>

        {books.map((book) => (
          <option key={book.key} value={book.key}>
            {book.title}
          </option>
        ))}
      </select>
    </div>

    <div>
      <label htmlFor="popoverTitle">Milestone Title</label>

      <input
        id="popoverTitle"
        type="text"
        required
        value={milestoneTitle}
        onChange={(event) => setMilestoneTitle(event.target.value)}
        placeholder="Read Chapters 1–10"
        className="w-full min-h-11 border border-stone-400
                   rounded-lg p-3 mt-1"
      />
    </div>

    <div>
      <label htmlFor="popoverNotes">
        Discussion Notes (Optional)
      </label>

      <textarea
        id="popoverNotes"
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        placeholder="Discussion topics or reading instructions..."
        className="w-full min-h-24 border border-stone-400
                   rounded-lg p-3 mt-1"
      />
    </div>

    <button
  type="submit"
  className="w-full min-h-11 bg-green-900
             text-white rounded-lg px-4 py-3
             cursor-pointer hover:bg-green-800
             transition-colors"
>
  Create Milestone
</button>

    <button
      type="button"
      onClick={() => setIsCreating(false)}
      className="w-full min-h-11 border border-green-900
                 text-green-900 rounded-lg px-4 py-2
                 cursor-pointer hover:bg-green-100"
    >
      Cancel
    </button>

  </form>
)}
    </div>
  );
}

export default MilestonePopover;