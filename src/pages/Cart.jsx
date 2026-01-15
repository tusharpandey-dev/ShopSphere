import { useSelector } from "react-redux";
import CartItem from "../features/cart/CartItem";

const Cart = () => {
  const items = useSelector(s => s.cart.items);

  return (
    <div className="p-5">
      {items.length === 0 && <p>Cart Empty</p>}
      {items.map(item => <CartItem key={item.id} item={item} />)}
    </div>
  );
};

export default Cart;
