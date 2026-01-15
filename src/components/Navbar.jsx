import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

const Navbar = () => {
  const { isAuth, user } = useSelector((s) => s.auth);
  const cartCount = useSelector((s) => s.cart.items.length);
  const dispatch = useDispatch();

  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-blue-600">
        ShopSphere
      </Link>

      <div className="flex items-center gap-4">
        <Link to="/cart">Cart ({cartCount})</Link>

        {isAuth ? (
          <>
            <span className="text-sm text-gray-600">
              Hi, {user.username}
            </span>
            <button
              onClick={() => dispatch(logout())}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
