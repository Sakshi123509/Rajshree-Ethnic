import { Heart, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
};

export function ProductCard({ product, isWishlisted, onToggleWishlist }: ProductCardProps) {
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
          <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
        </Link>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className={`wishlist-button ${isWishlisted ? 'is-active' : ''}`} onClick={() => onToggleWishlist(product)} aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}>
          <Heart size={17} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
        <Link className="quick-view" to={`/product/${product.id}`}>
          Quick view <Plus size={14} />
        </Link>
      </div>
      <div className="product-card-info">
        <div>
          <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
          <p className="product-meta">{product.category} · {product.color}</p>
        </div>
        <div className="product-price-row">
          <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
          <span className="product-original">₹{product.originalPrice.toLocaleString('en-IN')}</span>
          <span className="product-discount">{discount}% off</span>
        </div>
      </div>
    </article>
  );
}
