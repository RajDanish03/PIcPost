import { Link } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("token"); // check if user is logged in

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        {/* Brand */}
        <Link className="navbar-brand fw-bold" to="/">
          PicPost
        </Link>

        {/* Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Feed
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/add-post">
                Add Post
              </Link>
            </li>

            {/* Show Login/Signup only if user is NOT logged in */}
            {!token && (
              <>

                <li className="nav-item">
                  <Link className="nav-link" to="/signup">
                    Signup
                  </Link>
                </li>
              </>
            )}

            {/* Show Logout if user is logged in */}
            {token && (
              <li className="nav-item">
                <button
                  className="btn btn-link nav-link"
                  onClick={() => {
                    localStorage.removeItem("token"); // remove token
                    window.location.reload(); // refresh page to update navbar
                  }}
                >
                  Logout
                </button>
              </li>
            )}

          </ul>
        </div>

      </div>
    </nav>
  );
}
