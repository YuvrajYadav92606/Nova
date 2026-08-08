import { Link } from "react-router-dom";

import { convertToINR } from "../../services/currencyService";

import "./ProductCard.css";

function ProductCard({ product }) {
  if (!product) {
    return null;
  }

  const { id, title, price, rating, discountPercentage, category, thumbnail } =
    product;

  const formattedPrice = Math.round(convertToINR(price));

  return (
    <article className="product-card">
      <Link to={`/product/${id}`}>
        <div className="product-image-wrapper">
          {discountPercentage > 0 && (
            <span className="discount-badge">
              -{Math.round(discountPercentage)}%
            </span>
          )}

          <img src={thumbnail} alt={title} loading="lazy" />
        </div>

        <div className="product-info">
          <span className="product-category">
            {category?.replaceAll("-", " ")}
          </span>

          <h2 className="product-title">{title}</h2>

          <div className="product-price-row">
            <span className="product-price">
              ₹{formattedPrice.toLocaleString("en-IN")}
            </span>

            <span className="product-rating">
              ★ {rating?.toFixed(1) || "—"}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default ProductCard;
