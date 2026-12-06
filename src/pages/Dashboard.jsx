import RecommendedClubs from "../components/RecommendedClubs";
import RecommendedBooks from "../components/RecommendedBooks";
import CurrentReads from "../components/CurrentReads";
import UpcomingNotifications from "../components/UpcomingNotifications";
import VideoPanel from "../components/VideoPanel";
function Dashboard({clubs, personalShelf, setActivePage, openShelfBook }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10 space-y-12">

      {/* SECTION 1: Welcome and Reading Activity */}

      <section className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-8 items-start">

        <div className="flex flex-col gap-6 min-w-0">

          {/* Welcome Message */}

          <div>
            <p className="text-sm uppercase tracking-widest text-[##CB7B91]">
              Your Literary Community
            </p>

            <h1 className="text-4xl md:text-5xl font-serif text-[#1B4031] mt-3">
              There's more to every story.
            </h1>

            <p className="text-[#56392F] mt-4">
              Discover new perspectives and share your love of literature.
            </p>
          </div>

          {/* Upcoming Notifications */}

  <UpcomingNotifications clubs={clubs} />

          {/* Update Current Reads */}

<CurrentReads
  personalShelf={personalShelf}
  onViewShelf={() => setActivePage("Profile")}
  openShelfBook={openShelfBook}
/>

        </div>

        {/* First Vertical Video */}

{/* First Vertical Video */}

<div className="w-full max-w-sm mx-auto">
  <VideoPanel
    src={`${import.meta.env.BASE_URL}videos/young-love.mp4`}
    aspectRatio="2160 / 4096"
    description="Two readers connecting in a library."
  />
</div>

      </section>


      {/* SECTION 2: Landscape Video */}

      <section className="rounded-xl overflow-hidden bg-[#CB7B91]">

<VideoPanel
  src={`${import.meta.env.BASE_URL}videos/just-girls.mp4`}
  aspectRatio="16 / 9"
  description="Readers sharing a moment together."
/>

        <div className="p-6 text-center">
          <h2 className="text-3xl font-serif text-[#EED37E]">
            Reading is better together.
          </h2>

          <p className="text-white mt-2">
            Every reader brings a different perspective.
          </p>
        </div>

      </section>


      {/* SECTION 3: Recommended Books */}

      <section className="min-w-0">

        <RecommendedBooks
  onDiscover={() => setActivePage("Discover")}
/>
      </section>


      {/* SECTION 4: Recommended Clubs */}

{/* SECTION 4: Recommended Clubs */}

<section className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-8 items-center">

  <div className="w-full max-w-sm mx-auto">
    <VideoPanel
      src={`${import.meta.env.BASE_URL}videos/men-reading.mp4`}
      aspectRatio="9 / 16"
      description="Men reading together."
    />
  </div>

  <RecommendedClubs
    onExploreClubs={() => setActivePage("Clubs")}
  />
      </section>

    </section>
  );
}

export default Dashboard;