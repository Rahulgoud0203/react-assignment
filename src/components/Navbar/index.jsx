import "./index.css";
import { Link } from "react-router";
const Navbar = () => {
  return (
    <>
      <div className="nav">
        <nav className="nav-bar">
          <Link to="/">
            <p>Home</p>
          </Link>
          <Link to="/about">
            <p>About</p>
          </Link>
          <Link to="/contact">
            <p>Contact</p>
          </Link>
        </nav>
      </div>
    </>
  );
};
export default Navbar;
