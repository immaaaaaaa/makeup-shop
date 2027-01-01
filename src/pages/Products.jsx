import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../services/productThunks";
import ProductCard from "../components/ProductCard";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
const ITEMS_PER_PAGE = 12; // Number of items to display per page

function Products() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  // liste per i menù
  const [currentPage, setCurrentPage] = useState(1);
  const [brand, setBrand] = useState("");
  const [type, setType] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") ?? "";

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to top when the page changes
  }, [currentPage]);

  const brands = [...new Set(items.map((product) => product.brand))]
    .filter(Boolean) // Filter out empty strings
    .sort();
  const types = [...new Set(items.map((product) => product.type))]
    .filter(Boolean)
    .sort();
  //il fultro dei prodotti in base ai criteri di ricerca e filtro
  const filteredItems = items.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesBrand = brand === "" || product.brand === brand;
    const matchesType = type === "" || product.type === type;
    const matchesPrice = maxPrice === "" || product.price <= Number(maxPrice);
    return matchesSearch && matchesBrand && matchesType && matchesPrice;
  });

  // PAGINAZIONE
  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const index = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(index, index + ITEMS_PER_PAGE);

  // Reset
  const resetFilters = () => {
    setSearchParams({});
    setBrand("");
    setType("");
    setMaxPrice("");
    setCurrentPage(1);
  };
  if (status === "loading") return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Products</h1>
      <div className="catalog">
        <aside className="filters">
          <select
            value={brand}
            onChange={(e) => {
              setBrand(e.target.value);
              setCurrentPage(1); // Reset to first page when brand filter changes
            }}
          >
            <option value="">All Brands</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setCurrentPage(1); // Reset to first page when type filter changes
            }}
          >
            <option value="">All Types</option>
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setCurrentPage(1); // Reset to first page when max price filter changes
            }}
            placeholder="Max Price"
          />
          <button onClick={resetFilters}>Reset filters</button>
        </aside>
        <section>
          {filteredItems.length === 0 ? (
            <p>No products found.</p>
          ) : (
            <>
              <div className="product-grid">
                {paginatedItems.map((product) => (
                  <ProductCard key={product.uid} product={product} />
                ))}
              </div>
              <div className="pagination">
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
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default Products;
