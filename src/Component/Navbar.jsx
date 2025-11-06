import { useState } from "react";

const Navbar = ({ setCategory, setSearchQuery }) => {
  const [activeCategory, setActiveCategory] = useState("general");
  const [searchInput, setSearchInput] = useState("");

  const categories = [
    "technology",
    "business",
    "health",
    "science",
    "sport",
    "entertainment",
  ];

  const handleCategoryClick = (category) => {
    setCategory(category);
    setActiveCategory(category);
    setSearchQuery(""); // reset search when category changes
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput);
    setActiveCategory(""); // optional: deselect category when searching
  };

  return (
    <nav
      className="navbar navbar-expand-lg bg-body-tertiary"
      data-bs-theme="dark"
    >
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <span className="badge bg-light text-dark fs-4">Newsly-App</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {categories.map((category) => (
              <li className="nav-item" key={category}>
                <div
                  className="nav-link"
                  style={{
                    cursor: "pointer",
                    fontWeight: activeCategory === category ? "bold" : "normal",
                    color: activeCategory === category ? "#ffc107" : "#fff",
                    transition: "color 0.3s, font-weight 0.3s",
                  }}
                  onClick={() => handleCategoryClick(category)}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </div>
              </li>
            ))}
          </ul>

          {/* Search Form */}
          <form className="d-flex" onSubmit={handleSearch}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search news..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button className="btn btn-outline-light" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
