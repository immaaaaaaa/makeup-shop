import React from "react";
import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>
        Welcome to the Admin Dashboard. Here you can manage products, view
        orders, and perform administrative tasks.
      </p>
      <Link to="/admin/products">Manage Products</Link>
    </div>
  );
}

export default AdminDashboard;
