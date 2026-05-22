import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5">

      <h1 className="text-3xl font-bold">
        ShopHub
      </h1>

      <div className="flex gap-8 text-lg">

        <Link to="/">Home</Link>

        <Link to="/products">Products</Link>

        <Link to="/cart">Cart</Link>

        <Link to="/login">Login</Link>

      </div>

    </nav>
  );
}

export default Navbar;