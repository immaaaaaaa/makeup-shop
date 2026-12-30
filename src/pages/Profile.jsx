import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../services/orderThunks";
function Profile() {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const { items, status, error } = useSelector((state) => state.orders);

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchOrders(user.id));
    }
  }, [dispatch, user?.id]);

  if (!user) {
    return <p>Log in to view the profile.</p>;
  }

  return (
    <div>
      <h1>Profile </h1>
      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong> Email: </strong> {user.email}
      </p>

      <h2>Your Order </h2>
      {status === "loading" && <p>Order loading</p>}
      {status === "failed" && <p>Error: {error}</p>}
      {status === "succeeded" && items.length === 0 && <p>No orders</p>}

      {items.length > 0 && (
        <ul>
          {items.map((order) => (
            <li key={order.id}>
              <p>
                <strong>Data:</strong>{" "}
                {new Date(order.date).toLocaleDateString()} —{" "}
                <strong>Total:</strong>${order.total.toFixed(2)}
              </p>
              <ul>
                {order.items?.map((item) => (
                  <li key={item.uid}>
                    {item.name} — Quantity:{item.quantity}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Profile;
