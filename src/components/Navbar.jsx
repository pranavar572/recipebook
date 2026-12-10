
import React from 'react';

function Navbar({ onAddClick }) {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3">
      <div className="container">
        <a className="navbar-brand fw-bold fs-3 text-success" href="/">
          🍃 RecipeBook
        </a>

        <div className="ms-auto d-flex align-items-center gap-3">
          <a href="/" className="nav-link fw-semibold">
            Home
          </a>

          <button
            className="btn btn-success rounded-pill px-4"
            onClick={onAddClick}
          >
            + Add Recipe
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
