import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  addProduct,
  editProduct,
  removeProduct,
} from "../services/productThunks";

const EMPTY = {
  name: "",
  brand: "",
  type: "",
  price: "",
  image: "",
  description: "",
};

function AdminProducts() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [status, dispatch]);

  const localProducts = items.filter((p) => p.source === "local");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  const resetForm = () => {
    setValues(EMPTY);
    setErrors({});
    setEditingId(null);
  };

  const validate = () => {
    const newErrors = {};
    if (!values.name.trim()) newErrors.name = "Name is required";
    if (!values.brand.trim()) newErrors.brand = "Brand is required";
    if (!values.type.trim()) newErrors.type = "Type is required";
    if (!(Number(values.price) > 0))
      newErrors.price = "Price must be greater than 0";
    if (!values.description.trim())
      newErrors.description = "Description is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const original = localProducts.find((p) => p.id === editingId);
    const product = {
      name: values.name.trim(),
      brand: values.brand.trim().toLowerCase(),
      type: values.type.trim(),
      price: Number(values.price),
      image: values.image.trim() || "/no-image.jpg",
      description: values.description.trim(),
      rating: original?.rating ?? null,
      tags: original?.tags ?? [],
    };

    const success = await dispatch(
      editingId ? editProduct(editingId, product) : addProduct(product),
    );
    setMessage(success ? "Product saved" : "Something went wrong");
    if (success) resetForm();
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setErrors({});
    setMessage("");
    setValues({
      name: p.name,
      brand: p.brand,
      type: p.type,
      price: String(p.price),
      image: p.image,
      description: p.description,
    });
  };

  const handleDelete = async (p) => {
    if (!window.confirm(`Delete "${p.name}"?`)) return;
    const success = await dispatch(removeProduct(p.id));
    setMessage(success ? "Product deleted" : "Something went wrong");
    if (success && editingId === p.id) resetForm();
  };

  if (status === "idle" || status === "loading") return <div>Loading...</div>;

  return (
    <div className="form-page">
      <h1>Manage products</h1>

      <h2>{editingId ? "Edit product" : "New product"}</h2>
      <form onSubmit={handleSubmit} noValidate>
        {Object.keys(EMPTY).map((field) => (
          <div key={field}>
            <label htmlFor={field}>{field}</label>
            <input
              id={field}
              name={field}
              type={field === "price" ? "number" : "text"}
              value={values[field]}
              onChange={handleChange}
            />
            {errors[field] && <p style={{ color: "red" }}>{errors[field]}</p>}
          </div>
        ))}
        <button type="submit">{editingId ? "Save" : "Create"}</button>
        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>
      {message && <p>{message}</p>}

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Brand</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {localProducts.map((p) => (
            <tr key={p.uid}>
              <td>{p.name}</td>
              <td>{p.brand}</td>
              <td>${p.price.toFixed(2)}</td>
              <td>
                <button onClick={() => startEdit(p)}>Edit</button>
                <button onClick={() => handleDelete(p)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminProducts;
