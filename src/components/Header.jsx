import { Link } from "react-router-dom";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow sticky-top">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-3 text-warning" to="/">
          🎬 MovieExplorer
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbar">

          {/* Left Menu */}
          <ul className="navbar-nav me-auto ms-4">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/favorites">
                ❤️ Favorites
              </Link>
            </li>

          </ul>

          {/* Search */}
          <form className="d-flex me-3">

            <input
              className="form-control me-2"
              type="search"
              placeholder="Search movies..."
            />

            <button className="btn btn-warning">
              Search
            </button>

          </form>

        </div>
      </div>
    </nav>
  );
}

export default Header;