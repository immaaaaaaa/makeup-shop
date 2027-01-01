import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="card">
      <Link to={`/products/${product.uid}`} className="card">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            if (!e.target.src.endsWith("/no-image.jpg"))
              e.target.src = "/no-image.jpg";
          }}
        />
        <p className="card-brand">{product.brand}</p>
        <p className="card-name">{product.name}</p>
        <p className="card-price">${product.price.toFixed(2)}</p>
      </Link>
      <button onClick={() => dispatch(addToCart(product))}>Add to cart</button>
    </div>
  );
}

export default ProductCard;
