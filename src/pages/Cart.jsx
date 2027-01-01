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
  const user = useSelector((state) => state.auth.user);
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  if (items.length === 0) {
    return (
      <div className="form-page">
        <p>Your cart is empty</p>
        <Link to="/products">Go to products</Link>
      </div>
    );
  }

  return (
    <div className="cart">
      <h1>Cart</h1>
      {items.map((item) => (
        <div key={item.uid} className="cart-item">
          <img
            src={item.image}
            alt={item.name}
            onError={(e) => {
              if (!e.target.src.endsWith("/no-image.jpg")) {
                e.target.src = "/no-image.jpg";
              }
            }}
          />
          <div className="cart-info">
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
        </div>
      ))}

      <h2>Total: ${total.toFixed(2)}</h2>
      <button onClick={() => dispatch(clearCart())}>Clear cart</button>
      {user ? (
        <Link to="/checkout" className="cta">
          Proceed to checkout
        </Link>
      ) : (
        <>
          <p>Log in or register to complete your order</p>
          <Link to="/login" state={{ from: "/checkout" }} className="cta">
            Log in to checkout
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;
