import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../services/productThunks";
import ProductCard from "../components/ProductCard";
import { useState, useEffect } from "react";

const ITEMS_PER_PAGE = 12; // Number of items to display per page

function Products() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top when the page changes
    behavior: "smooth";
  }, [currentPage]);

  const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE);
  const index = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = items.slice(index, index + ITEMS_PER_PAGE);

  if (status === "loading") return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Products</h1>
      <div className="product-grid">
        {paginatedItems.map((product) => (
          <ProductCard key={product.uid} product={product} />
        ))}
      </div>
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        Previous
      </button>
      <span>
        {currentPage} of {totalPages}
      </span>
      <button
        disabled={currentPage >= totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default Products;
