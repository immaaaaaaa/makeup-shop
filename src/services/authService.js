const API_URL = "http://localhost:3001";

export async function loginRequest(email, password) {
  const response = await fetch(
    `${API_URL}/users?email=${encodeURIComponent(email)}`,
  );
  if (!response.ok) {
    throw new Error("Login failed");
  }
  const users = await response.json();
  const user = users[0];
  if (!user || user.password !== password) {
    throw new Error("Invalid credentials");
  }
  const { password: _, ...safeUser } = user; // Exclude password from the returned user object
  return safeUser;
}

export async function registerRequest(name, email, password) {
  const check = await fetch(
    `${API_URL}/users?email=${encodeURIComponent(email)}`,
  );
  if (!check.ok) throw new Error("Registration failed");
  const existing = await check.json();
  if (existing.length > 0) throw new Error("Email already registered");

  const response = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, role: "user" }),
  });
  if (!response.ok) throw new Error("Registration failed");

  const { password: _, ...safeUser } = await response.json();
  return safeUser;
}
