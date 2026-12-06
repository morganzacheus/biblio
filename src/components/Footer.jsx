function Footer({ setActivePage }) {

  const pages = [
    "Dashboard",
    "Discover",
    "Clubs",
    "Profile"
  ];

  return (
    <footer className="bg-[#1B4031] text-[#F6F5FD] border-t-4 border-t-[#EED37E] border-b-8 border-b-[#CB7B91]">

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* SECTION 1: Brand and Navigation */}

        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-10">

          {/* Brand */}

          <div>
            <h2 className="text-5xl font-serif text-[#EED37E]">
              Biblio.
            </h2>

            <p className="text-lg mt-3">
              For Readers & Writers.
            </p>

            <p className="text-sm mt-3 max-w-sm">
              A space for stories, perspectives,
              and meaningful connections.
            </p>
          </div>

          {/* Explore */}

          <nav aria-label="Footer navigation">

            <h3 className="text-xl font-serif text-[#EED37E] mb-3">
              Explore
            </h3>

            <ul>
              {pages.map((page) => (
                <li key={page}>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePage(page);
                      window.scrollTo(0, 0);
                    }}
                    className="min-h-11 cursor-pointer hover:text-[#EED37E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EED37E]"
                  >
                    {page}
                  </button>
                </li>
              ))}
            </ul>

          </nav>

          {/* About */}

          <div>
            <h3 className="text-xl font-serif text-[#EED37E] mb-3">
              About
            </h3>

            <p className="text-sm">
              Connecting readers through literature
              and shared experiences.
            </p>

            <a
              href="https://openlibrary.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-11 underline hover:text-[#EED37E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EED37E]"
            >
              Powered by Open Library ↗
            </a>
          </div>

        </div>

        {/* SECTION 2: Writing Workshops */}

        <section className="bg-[#2D182F] rounded-xl p-6 md:p-8 mt-10">

          <div className="flex flex-wrap justify-between items-center gap-3">

            <p className="text-xs uppercase tracking-widest text-[#CB7B91]">
              For the Writers
            </p>

            <p className="text-sm text-[#EED37E]">
              Coming Soon
            </p>

          </div>

          <h2 className="text-3xl font-serif text-[#EED37E] mt-4">
            The Writing Workshops
          </h2>

          <p className="italic mt-3">
            Every reader has a story of their own.
          </p>

          <p className="text-sm mt-3 max-w-2xl">
            A creative space to share your writing,
            exchange perspectives, and grow alongside
            fellow writers.
          </p>

        </section>

        {/* SECTION 3: Closing Statement */}

        <div className="border-t border-[#EED37E] mt-10 pt-6 flex flex-wrap justify-between items-center gap-4">

          <p className="text-sm">
            © {new Date().getFullYear()} Biblio.
          </p>

          <p className="font-serif italic text-[#EED37E]">
            There's more to every story.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;