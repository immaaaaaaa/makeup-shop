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
