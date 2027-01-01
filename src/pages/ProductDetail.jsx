import { Link, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../services/productThunks";
import { addToCart } from "../store/cartSlice";

function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const product = items.find((p) => p.uid === id);

  if (status === "idle" || status === "loading") return <div>Loading...</div>;

  if (!product) {
    return (
      <div>
        <p>Product not found</p>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="detail">
      <img
        onError={(e) => {
          if (!e.target.src.endsWith("/no-image.png")) {
            e.target.src = "/no-image.png";
          }
        }}
        src={product.image}
        alt={product.name}
      />
      <h1>{product.name}</h1>
      <p>Brand: {product.brand}</p>
      <p>Type: {product.type}</p>
      <p>Price: ${product.price.toFixed(2)}</p>
      <p>Rating: {product.rating ? product.rating : "Not rated"}</p>
      <p>Description: {product.description}</p>
      {product.tags && product.tags.length > 0 && (
        <div>
          {product.tags.map((tag) => (
            <span key={tag}> {tag} </span>
          ))}
        </div>
      )}
      <Link to="/products">Back to Products</Link>
      <button onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
    </div>
  );
}
export default ProductDetail;
