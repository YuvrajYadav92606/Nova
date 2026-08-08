import { useEffect, useMemo, useState } from "react";

import { getProducts } from "../../services/productService";
import ProductCard from "../../components/ProductCard/ProductCard";
import { convertToINR } from "../../services/currencyService";

import "./Shop.css";

function Shop() {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOption, setSortOption] = useState("featured");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts();

        const productList = Array.isArray(data) ? data : data?.products || [];

        setProducts(productList);
      } catch (err) {
        console.error("Failed to load products:", err);

        setError("We couldn't load the collection. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  /*
   * Get unique categories from products
   */
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(products.map((product) => product.category).filter(Boolean)),
    ];

    return uniqueCategories;
  }, [products]);

  /*
   * Filter + search + sort
   */
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase().trim();

      result = result.filter((product) => {
        const title = product.title?.toLowerCase() || "";
        const category = product.category?.toLowerCase() || "";
        const description = product.description?.toLowerCase() || "";

        return (
          title.includes(query) ||
          category.includes(query) ||
          description.includes(query)
        );
      });
    }

    // Category
    if (selectedCategory !== "all") {
      result = result.filter(
        (product) => product.category === selectedCategory,
      );
    }

    // Sorting
    switch (sortOption) {
      case "price-low":
        result.sort((a, b) => convertToINR(a.price) - convertToINR(b.price));
        break;

      case "price-high":
        result.sort((a, b) => convertToINR(b.price) - convertToINR(a.price));
        break;

      case "rating":
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;

      case "name":
        result.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
        break;

      default:
        break;
    }

    return result;
  }, [products, searchTerm, selectedCategory, sortOption]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSortOption("featured");
  };

  return (
    <main className="shop-page">
      <div className="shop-container">
        {/* =====================================
            SHOP HEADER
        ===================================== */}

        <section className="shop-header">
          <div className="shop-heading">
            <span className="shop-eyebrow">THE NOVA COLLECTION</span>

            <h1>
              Things worth
              <br />
              having.
            </h1>

            <p>
              Explore our curated collection of everyday essentials, modern
              pieces, and things that simply make life better.
            </p>
          </div>
        </section>

        {/* =====================================
            FILTER BAR
        ===================================== */}

        <section className="shop-controls">
          {/* SEARCH */}

          <div className="search-wrapper">
            <span className="search-icon">⌕</span>

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
            />

            {searchTerm && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          {/* CATEGORY */}

          <div className="category-filters">
            <button
              type="button"
              className={
                selectedCategory === "all"
                  ? "category-button active"
                  : "category-button"
              }
              onClick={() => setSelectedCategory("all")}
            >
              All
            </button>

            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={
                  selectedCategory === category
                    ? "category-button active"
                    : "category-button"
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category.replaceAll("-", " ")}
              </button>
            ))}
          </div>

          {/* SORT */}

          <div className="sort-wrapper">
            <span>Sort</span>

            <select
              value={sortOption}
              onChange={(event) => setSortOption(event.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>

              <option value="price-low">Price: Low to High</option>

              <option value="price-high">Price: High to Low</option>

              <option value="rating">Highest Rated</option>

              <option value="name">Name: A-Z</option>
            </select>
          </div>
        </section>

        {/* =====================================
            RESULTS INFO
        ===================================== */}

        {!loading && !error && (
          <div className="results-row">
            <p>
              <strong>{filteredProducts.length}</strong>{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </p>

            {(searchTerm ||
              selectedCategory !== "all" ||
              sortOption !== "featured") && (
              <button
                type="button"
                className="reset-filters"
                onClick={clearFilters}
              >
                Reset filters ×
              </button>
            )}
          </div>
        )}

        {/* =====================================
            LOADING
        ===================================== */}

        {loading && (
          <div className="product-grid">
            {Array.from({ length: 8 }).map((_, index) => (
              <div className="product-skeleton" key={index}>
                <div className="skeleton-image" />

                <div className="skeleton-line short" />
                <div className="skeleton-line" />
                <div className="skeleton-line price" />
              </div>
            ))}
          </div>
        )}

        {/* =====================================
            ERROR
        ===================================== */}

        {!loading && error && (
          <div className="shop-message">
            <div className="message-icon">!</div>

            <h2>Something went wrong.</h2>

            <p>{error}</p>

            <button type="button" onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        )}

        {/* =====================================
            PRODUCTS
        ===================================== */}

        {!loading && !error && filteredProducts.length > 0 && (
          <section className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        )}

        {/* =====================================
            EMPTY STATE
        ===================================== */}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="shop-message empty">
            <div className="message-icon">⌕</div>

            <h2>Nothing found.</h2>

            <p>We couldn't find anything matching your search.</p>

            <button type="button" onClick={clearFilters}>
              View all products
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default Shop;
