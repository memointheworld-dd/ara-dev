import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Anasayfa</Link> |{" "}
      <Link to="/cart">Sepetim</Link>
    </nav>
  );
}

export default Navbar;