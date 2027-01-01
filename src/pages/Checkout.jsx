import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { createOrder } from "../services/orderThunks";
import { clearCart } from "../store/cartSlice";

const FIELDS = [
  { name: "fullName", label: "Full name" },
  { name: "address", label: "Address" },
  { name: "city", label: "City" },
  { name: "zip", label: "ZIP code" },
  { name: "card", label: "Card number (fake, 16 digits)" },
];

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const items = useSelector((state) => state.cart.items);
  const { status, error } = useSelector((state) => state.orders);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const [values, setValues] = useState({
    fullName: "",
    address: "",
    city: "",
    zip: "",
    card: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    FIELDS.forEach(({ name, label }) => {
      if (!values[name].trim()) newErrors[name] = `${label} is required`;
    });
    if (values.zip && !/^\d{5}$/.test(values.zip)) {
      newErrors.zip = "ZIP code must be 5 digits";
    }
    if (values.card && !/^\d{16}$/.test(values.card)) {
      newErrors.card = "Card number must be 16 digits";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const { card, ...shipping } = values; // la carta non viene salvata
    const success = await dispatch(
      createOrder({
        userId: user.id,
        items,
        total: Number(total.toFixed(2)),
        shipping,
        date: new Date().toISOString(),
      }),
    );

    if (success) {
      dispatch(clearCart());
      navigate("/profile");
    }
  };

  if (items.length === 0) {
    return (
      <div>
        <p>Your cart is empty</p>
        <Link to="/products">Go to products</Link>
      </div>
    );
  }

  return (
    <div className="form-page">
      <h1>Checkout</h1>
      <p>Total: ${total.toFixed(2)}</p>
      <form onSubmit={handleSubmit} noValidate>
        {FIELDS.map(({ name, label }) => (
          <div key={name}>
            <label htmlFor={name}>{label}</label>
            <input
              id={name}
              name={name}
              value={values[name]}
              onChange={handleChange}
            />
            {errors[name] && <p style={{ color: "red" }}>{errors[name]}</p>}
          </div>
        ))}
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : "Place order"}
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  );
}

export default Checkout;
