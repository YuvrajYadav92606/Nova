import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getProductById } from "../../services/productService";
import { useCart } from "../../context/CartContext";
import { convertToINR, formatINR } from "../../services/currencyService";

import "./Product.css";

function Product() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);
        setError("");

        const data = await getProductById(id);

        setProduct(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load this product.");
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <main className="product-page">
        <div className="product-state">
          <p>Loading product...</p>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="product-page">
        <div className="product-state">
          <h2>Product unavailable</h2>

          <p>We couldn't find the product you're looking for.</p>

          <Link to="/shop" className="back-button">
            ← Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const priceInINR = convertToINR(product.price);

  const category = product.category
    .replaceAll("-", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

 const handleAddToCart = () => {
   addToCart(product);

   setAddedToCart(true);

   setTimeout(() => {
     setAddedToCart(false);
   }, 2000);
 };

  return (
    <main className="product-page">
      {/* Breadcrumb */}

      <div className="product-breadcrumb">
        <Link to="/">Home</Link>

        <span>/</span>

        <Link to="/shop">Shop</Link>

        <span>/</span>

        <span>{product.title}</span>
      </div>

      <section className="product-details">
        {/* Product Gallery */}

        <div className="product-gallery">
          <div className="product-main-image">
            <img
              src={product.images?.[0] || product.thumbnail}
              alt={product.title}
            />
          </div>

          <div className="product-thumbnails">
            {product.images?.slice(0, 4).map((image, index) => (
              <div className="product-thumbnail" key={index}>
                <img src={image} alt={`${product.title} ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Product Information */}

        <div className="product-content">
          <span className="product-detail-category">{category}</span>

          <h1>{product.title}</h1>

          {/* Rating */}

          <div className="product-rating-row">
            <span className="detail-rating">★ {product.rating}</span>

            <span className="rating-separator">|</span>

            <span>{product.stock} available</span>
          </div>

          {/* Price */}

          <div className="product-price-large">{formatINR(priceInINR)}</div>

          {/* Description */}

          <p className="product-description">{product.description}</p>

          {/* Product Metadata */}

          <div className="product-meta">
            <div>
              <span>Brand</span>

              <strong>{product.brand || "NOVA"}</strong>
            </div>

            <div>
              <span>Category</span>

              <strong>{category}</strong>
            </div>

            <div>
              <span>Discount</span>

              <strong>{Math.round(product.discountPercentage)}% OFF</strong>
            </div>
          </div>

          {/* Add To Cart */}

          <button
            className={`add-cart-button ${addedToCart ? "added" : ""}`}
            onClick={handleAddToCart}
          >
            {addedToCart ? "Added to Cart ✓" : "Add to Cart"}

            <span>{addedToCart ? "✓" : "+"}</span>
          </button>

          {/* Delivery Information */}

          <p className="delivery-note">✓ Free delivery on eligible orders</p>
        </div>
      </section>
    </main>
  );
}

export default Product;
