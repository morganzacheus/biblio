import Footer from "./components/Footer";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Discover from "./pages/Discover";
import Clubs from "./pages/Clubs";
import Profile from "./pages/Profile";

function App() {
  const [selectedBookKey, setSelectedBookKey] = useState(null);
  const [activePage, setActivePage] = useState("Dashboard");
  const [personalShelf, setPersonalShelf] = useState(() => {
    const savedShelf = localStorage.getItem("biblioPersonalShelf");
    return savedShelf ? JSON.parse(savedShelf) : [];
  });
  const [clubs, setClubs] = useState(() => {
    const savedClubs = localStorage.getItem("biblioClubs");
    return savedClubs ? JSON.parse(savedClubs) : [];
  });
  useEffect(() => {
    localStorage.setItem(
      "biblioPersonalShelf",
      JSON.stringify(personalShelf)
    );
  }, [personalShelf]);
 useEffect(() => {
      localStorage.setItem(
        "biblioClubs",
        JSON.stringify(clubs)
      );
    }, [clubs]);  function addToShelf(book) {
    setPersonalShelf((previousShelf) => {
      if (previousShelf.some((item) => item.key === book.key)) {
        return previousShelf;
      }
      return [
        ...previousShelf,
        {
          ...book,
          status: "Want to Read",
          personalRating: 0,
          personalReview: "",
          isReviewPublic: false
        }
      ];
    });
  }

  function updateReadingStatus(bookKey, newStatus) {
    setPersonalShelf((previousShelf) =>
      previousShelf.map((book) =>
        book.key === bookKey
          ? { ...book, status: newStatus }
          : book
      )
    );
  }

  function removeFromShelf(bookKey) {
    setPersonalShelf((previousShelf) =>
      previousShelf.filter((book) => book.key !== bookKey)
    );
  }

  function updatePersonalRating(bookKey, newRating) {
    setPersonalShelf((previousShelf) =>
      previousShelf.map((book) =>
        book.key === bookKey
          ? { ...book, personalRating: newRating }
          : book
      )
    );
  }

  function updatePersonalReview(bookKey, newReview) {
    setPersonalShelf((previousShelf) =>
      previousShelf.map((book) =>
        book.key === bookKey
          ? { ...book, personalReview: newReview }
          : book
      )
    );
  }

  function updateReviewVisibility(bookKey, newVisibility) {
    setPersonalShelf((previousShelf) =>
      previousShelf.map((book) =>
        book.key === bookKey
          ? { ...book, isReviewPublic: newVisibility }
          : book
      )
    );
  }
  function createClub(name, description) {
    const newClub = {
      id: crypto.randomUUID(),
      name: name,
      description: description,
      books: [],
      readingSchedule: [],
      ratingSystem: {
        type: "stars",
        maxRating: 5
      }
    };

    setClubs((previousClubs) => [
      ...previousClubs,
      newClub
    ]);
  }

  function addToClubShelf(clubId, book) {
    setClubs((previousClubs) =>
      previousClubs.map((club) => {
        if (club.id !== clubId) {
          return club;
        }

        if (club.books.some((item) => item.key === book.key)) {
          return club;
        }

        return {
          ...club,
          books: [
            ...club.books,
            {
              ...book,
              status: "Upcoming",
              clubRating: 0,
              clubReview: ""
            }
          ]
        };
      })
    );
  }
  function updateClubReadingStatus(clubId, bookKey, newStatus) {
  setClubs((previousClubs) =>
    previousClubs.map((club) =>
      club.id === clubId
        ? {
            ...club,
            books: club.books.map((book) =>
              book.key === bookKey
                ? { ...book, status: newStatus }
                : book
            )
          }
        : club
    )
  );
}
function removeFromClubShelf(clubId, bookKey) {
  setClubs((previousClubs) =>
    previousClubs.map((club) =>
      club.id === clubId
        ? {
            ...club,
            books: club.books.filter(
              (book) => book.key !== bookKey
            )
          }
        : club
    )
  );
}
function createMilestone(clubId, bookKey, title, dueDate, notes) {
  const newMilestone = {
    id: crypto.randomUUID(),
    bookKey: bookKey,
    title: title,
    dueDate: dueDate,
    notes: notes,
    completed: false
  };

  setClubs((previousClubs) =>
    previousClubs.map((club) =>
      club.id === clubId
        ? {
            ...club,
            readingSchedule: [
              ...club.readingSchedule,
              newMilestone
            ]
          }
        : club
    )
  );
}
function openShelfBook(bookKey) {
  setSelectedBookKey(bookKey);
  setActivePage("Profile");
}
  const publicReviews = personalShelf.filter(
    (book) => book.isReviewPublic === true
  );
  return (
    <div className="min-h-screen bg-stone-100 flex flex-col">
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main className="flex-1">
        {activePage === "Dashboard" && ( 
          <Dashboard clubs={clubs}
                    personalShelf={personalShelf}
                    setActivePage={setActivePage}
                    openShelfBook={openShelfBook}
                    />
        )}
        {activePage === "Discover" && (
          <Discover
            addToShelf={addToShelf}
            publicReviews={publicReviews}
            clubs={clubs}
            addToClubShelf={addToClubShelf}
          />
        )}
        {activePage === "Clubs" && 
        <Clubs
          clubs={clubs}
          createClub={createClub}
          updateClubReadingStatus={updateClubReadingStatus}
          removeFromClubShelf={removeFromClubShelf}
          createMilestone={createMilestone}
        />
        }
        {activePage === "Profile" && (
          <Profile
            personalShelf={personalShelf}
            updateReadingStatus={updateReadingStatus}
            removeFromShelf={removeFromShelf}
            updatePersonalRating={updatePersonalRating}
            updatePersonalReview={updatePersonalReview}
            updateReviewVisibility={updateReviewVisibility}
            selectedBookKey={selectedBookKey}
            setSelectedBookKey={setSelectedBookKey}
          />
        )}
      </main>
      <Footer setActivePage={setActivePage} />
    </div>
  );
}

export default App;