import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../store/cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  if (items.length === 0) {
    return (
      <div>
        <p>Your Cart is empty</p>
        <Link to="/products">Go to products </Link>
      </div>
    );
  }
  return (
    <div>
      <h1>Cart </h1>
      {items.map((item) => (
        <div key={item.uid}>
          <img
            src={item.image}
            alt={item.name}
            width="80"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/no-image.png";
            }}
          />
          <h2>{item.name}</h2>
          <p>${item.price.toFixed(2)}</p>
          <button onClick={() => dispatch(decreaseQuantity(item.uid))}>
            -
          </button>
          <span> {item.quantity} </span>
          <button onClick={() => dispatch(increaseQuantity(item.uid))}>
            +
          </button>
          <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
          <button onClick={() => dispatch(removeFromCart(item.uid))}>
            Remove
          </button>
        </div>
      ))}

      <h2>Total: ${total.toFixed(2)}</h2>
      <button onClick={() => dispatch(clearCart())}>Clear cart</button>
      <Link to="/checkout">Proceed to checkout</Link>
    </div>
  );
}
export default Cart;
