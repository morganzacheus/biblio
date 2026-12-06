import ClubDetails from "./ClubDetails";
import ClubCard from "../components/ClubCards";
import {useState} from "react";
import { useEffect } from "react";

function Clubs({ clubs, createClub, 
  updateClubReadingStatus, 
  removeFromClubShelf, 
  createMilestone,
   }) {
  const [clubName, setClubName] = useState("");
  const [clubDescription, setClubDescription] = useState("");
  const [selectedClubId, setSelectedClubId] = useState(null);
  const selectedClub = clubs.find(club => club.id === selectedClubId);
function handleCreateClub(event) {
  event.preventDefault();

  if (!clubName.trim()) return;

  createClub(
    clubName.trim(),
    clubDescription.trim()
  );

  setClubName("");
  setClubDescription("");
}
if (selectedClub) {
  return (
    <ClubDetails
      club={selectedClub}
      onBack={() => setSelectedClubId(null)}
      updateClubReadingStatus={updateClubReadingStatus}
      removeFromClubShelf={removeFromClubShelf}
      createMilestone={createMilestone}
    />
  );
}
console.log("Clubs:", typeof createMilestone);
  return (
    <section className="p-8">
      <h2 className="text-3xl font-serif">Clubs</h2>
      <p>Create. Invite. Join. Read! </p>
    <form
  onSubmit={handleCreateClub}
  className="mt-6 max-w-lg bg-white border
             border-stone-300 rounded-xl p-6 shadow-sm"
>
  <h2 className="text-xl font-semibold mb-4">
    Create a Book Club
  </h2>

  <label
    htmlFor="clubName"
    className="block text-sm font-medium mb-2"
  >
    Club Name
  </label>

  <input
    id="clubName"
    type="text"
    required
    value={clubName}
    onChange={(event) =>
      setClubName(event.target.value)
    }
    placeholder="Enter your club's name"
    className="w-full min-h-11 border border-stone-400
               rounded-lg p-3 mb-4"
  />

  <label
    htmlFor="clubDescription"
    className="block text-sm font-medium mb-2"
  >
    Club Description
  </label>

  <textarea
    id="clubDescription"
    value={clubDescription}
    onChange={(event) =>
      setClubDescription(event.target.value)
    }
    placeholder="What is your book club about?"
    className="w-full min-h-32 border border-stone-400
               rounded-lg p-3"
  />

  <button
    type="submit"
    className="mt-4 w-full min-h-11 bg-green-900
               text-white rounded-lg px-4 py-3
               cursor-pointer hover:bg-green-800
               active:scale-95 transition-all
               focus-visible:outline-2
               focus-visible:outline-offset-2
               focus-visible:outline-green-900"
  >
    Create Club
  </button>
</form>
<section className="mt-10">

  <h2 className="text-2xl font-semibold">
    My Book Clubs
  </h2>

  {clubs.length === 0 ? (

    <p className="mt-4 text-stone-600">
      You haven't created any book clubs yet.
    </p>

  ) : (

    <div className="mt-6 grid grid-cols-1
                    sm:grid-cols-2 lg:grid-cols-3
                    gap-6">

      {clubs.map((club) => (
        <ClubCard
          key={club.id}
          club={club}
          onOpenClub={setSelectedClubId}
        />
      ))}

    </div>

  )}

</section>
    </section>
  );
}

export default Clubs;