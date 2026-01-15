import { useDispatch } from "react-redux";
import { addToCart } from "../cart/cartSlice";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="border rounded p-4 shadow">
      <img
        src={product.thumbnail}
        className="h-40 w-full object-cover"
      />
      <h3 className="font-bold mt-2">{product.title}</h3>
      <p className="text-green-600">₹{product.price}</p>

      <div className="flex gap-2 mt-2">
        <button
          onClick={() => dispatch(addToCart(product))}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Add Cart
        </button>
        <Link
          to={`/product/${product.id}`}
          className="border px-3 py-1 rounded"
        >
          View
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
