function RecommendedClubs({ onExploreClubs }) {

  const recommendedClubs = [
    {
      id: 1,
      name: "Between the Lines",
      genre: "Literary Fiction"
    },
    {
      id: 2,
      name: "Beyond Borders",
      genre: "World Literature"
    },
    {
      id: 3,
      name: "Sunday Readers",
      genre: "Contemporary Fiction"
    },
    {
      id: 4,
      name: "The Classics Club",
      genre: "Classic Literature"
    }
  ];

  return (
    <section className="flex flex-col gap-4 min-w-0">

      <h2 className="text-3xl font-serif text-[#1B4031]">
        Recommended Clubs
      </h2>

      {recommendedClubs.map((club) => (
        <article
          key={club.id}
          className="bg-[#1B4031] rounded-xl p-6"
        >
          <h3 className="text-xl font-serif text-[#EED37E]">
            {club.name}
          </h3>

          <p className="text-white text-sm mt-1">
            {club.genre}
          </p>
        </article>
      ))}

      <button
        type="button"
        onClick={onExploreClubs}
        className="min-h-11 bg-[#EED37E] text-black rounded-lg px-6 py-3 cursor-pointer hover:bg-green-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-900"
      >
        Explore Clubs →
      </button>

    </section>
  );
}

export default RecommendedClubs;