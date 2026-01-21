const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <span className="navbar-brand">
        🍕 Pizzería Mamma Mia!
      </span>

      <div className="ms-auto d-flex gap-2">
        <button className="btn btn-outline-light">
          🏠 Home
        </button>

        <button className="btn btn-outline-light">
          🔐 Login
        </button>

        <button className="btn btn-outline-light">
          🔒 Register
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
