import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../services/productThunks";
import ProductCard from "../components/ProductCard";

function Home() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const featured = items
    .filter((product) => product.source === "api")
    .filter((_, index) => index % 20 === 0)
    .slice(0, 12);

  return (
    <div>
      <section className="hero">
        <h1>It's time to shine</h1>
        <p>Discover our favourite makeup</p>
        <Link to="/products" className="cta">
          Shop now
        </Link>
      </section>

      <section>
        <h2>Featured products</h2>
        {status === "loading" && <p>Loading...</p>}
        {status === "failed" && <p>Error: {error}</p>}
        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard key={product.uid} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
