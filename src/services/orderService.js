const API_URL = "http://localhost:3001";

export async function createOrderRequest(order) {
  const response = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });
  if (!response.ok) {
    throw new Error("Order failed");
  }
  return response.json();
}
