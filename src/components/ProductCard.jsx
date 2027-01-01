import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div>
      <img
        width="200"
        src={product.image}
        alt={product.name}
        loading="lazy"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/no-image.jpg";
        }}
      />
      <h2>{product.name}</h2>
      <p>{product.brand}</p>
      <p>${product.price.toFixed(2)}</p>
      <Link to={`/products/${product.uid}`}>Dettagli</Link>
    </div>
  );
}

export default ProductCard;
