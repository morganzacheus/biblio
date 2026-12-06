function Navbar({ activePage, setActivePage }) {
  return (
    <nav className="bg-green-900 text-white p-6">
      <h1 className="text-4xl font-serif">Biblio</h1>
      <p className="text-sm">For Readers & Writers.</p>

      <div className="flex flex-wrap gap-6 mt-6">
       <button onClick={() => setActivePage("Dashboard")}
            className={`px-4 py-2 rounded-lg cursor-pointer
            hover:bg-green-800
            active:scale-95
            transition-all duration-150
            min-h-11 focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-white
            ${activePage === "Dashboard"
            ? "bg-green-700"
            : "bg-transparent"}`}>Dashboard</button>
        <button onClick={() => setActivePage("Discover")}
            className={`px-4 py-2 rounded-lg cursor-pointer
            hover:bg-green-800
            active:scale-95
            transition-all duration-150
            min-h-11 focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-white
            ${activePage === "Discover"
            ? "bg-green-700"
            : "bg-transparent"}`}>Discover</button>
        <button onClick={() => setActivePage("Clubs")}
            className={`px-4 py-2 rounded-lg cursor-pointer
            hover:bg-green-800
            active:scale-95
            transition-all duration-150
            min-h-11 focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-white
            ${activePage === "Clubs"
            ? "bg-green-700"
            : "bg-transparent"}`}>Clubs</button>
        <button onClick={() => setActivePage("Profile")}
            className={`px-4 py-2 rounded-lg cursor-pointer
            hover:bg-green-800
            active:scale-95
            transition-all duration-150
            min-h-11 focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-white
            ${activePage === "Profile"
            ? "bg-green-700"
            : "bg-transparent"}`}>Profile</button>
      </div>
    </nav>
  );
}

export default Navbar;