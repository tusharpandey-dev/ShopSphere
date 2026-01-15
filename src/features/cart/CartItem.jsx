import { useDispatch } from "react-redux";
import { removeFromCart } from "./cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex justify-between border p-3 mb-2">
      <p>{item.title} x {item.qty}</p>
      <button
        onClick={() => dispatch(removeFromCart(item.id))}
        className="text-red-500"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;
