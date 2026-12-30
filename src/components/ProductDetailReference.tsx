import { ChevronDown, Heart, Maximize2, Minus, Plus, Share2, ShoppingBag, Truck, X } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useState, type ReactNode } from 'react';
import { getProduct, type Product } from '@/data/products';

type ProductDetailReferenceProps = {
  wishlist: Product[];
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size: string, quantity?: number) => void;
};

const formatPrice = (value: number) => `₹${value.toLocaleString('en-IN')}`;

export function ProductDetailReference({ wishlist, onToggleWishlist, onAddToCart }: ProductDetailReferenceProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProduct(id ?? '');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [openSection, setOpenSection] = useState('description');

  if (!product) return <div className="reference-not-found"><h1>Product not found</h1><Link to="/shop/collections">Back to collection</Link></div>;

  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const size = product.sizes[0] ?? 'M';
  const addProductToCart = () => onAddToCart(product, size, quantity);
  const buyNow = () => { addProductToCart(); navigate('/checkout'); };
  const toggleSection = (section: string) => setOpenSection((current) => current === section ? '' : section);

  return <div className="reference-product-page">
    <div className="reference-breadcrumb"><Link to="/">Home</Link><span>/</span><Link to={`/shop/${product.category.toLowerCase()}`}>{product.category}</Link><span>/</span><span>{product.name}</span></div>
    <div className="reference-product-layout">
      <section className="reference-gallery" aria-label={`${product.name} image gallery`}>
        <div className="reference-thumbs">{product.gallery.map((image, index) => <button key={`${image}-${index}`} className={selectedImage === index ? 'active' : ''} onClick={() => setSelectedImage(index)} aria-label={`View image ${index + 1}`}><img src={image} alt="" /></button>)}</div>
        <button className="reference-main-image" onClick={() => setZoomOpen(true)} aria-label="Enlarge product image"><img src={product.gallery[selectedImage]} alt={product.name} /><span><Maximize2 size={13} /> View larger</span></button>
      </section>
      <section className="reference-product-info">
        <span className="reference-brand">Rajshree ATELIER</span>
        <h1>{product.name}</h1>
        <div className="reference-price">{formatPrice(product.price)}</div>
        <div className="reference-stock"><i /> In stock</div>
        <div className="reference-buy-row"><div className="reference-quantity"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={14} /></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity"><Plus size={14} /></button></div><button className="reference-add" onClick={addProductToCart}><ShoppingBag size={14} /> Add to cart</button></div>
        <button className="reference-buy-now" onClick={buyNow}>Buy now</button>
        <div className="reference-sku">SKU: {product.id.slice(0, 7).toUpperCase()}</div>
        <div className="reference-info-actions"><button onClick={() => onToggleWishlist(product)}><Heart size={14} fill={isWishlisted ? 'currentColor' : 'none'} /> {isWishlisted ? 'Saved' : 'Save to wishlist'}</button><button onClick={() => navigator.clipboard?.writeText(window.location.href)}><Share2 size={14} /> Share</button></div>
        <div className="reference-sections">
          <ReferenceAccordion title="Description" open={openSection === 'description'} onClick={() => toggleSection('description')}><p>{product.description}</p><ul>{product.details.slice(0, 3).map((detail) => <li key={detail}>{detail}</li>)}</ul></ReferenceAccordion>
          <ReferenceAccordion title="Shipping and delivery" open={openSection === 'shipping'} onClick={() => toggleSection('shipping')}><p><strong>Shipping time:</strong> Complimentary delivery across India in 3–5 business days.</p><p><strong>Order processing:</strong> Each piece is checked and packed with care before dispatch.</p><p><Truck size={14} /> Track your order from the confirmation email.</p></ReferenceAccordion>
          <ReferenceAccordion title="Return & exchange" open={openSection === 'returns'} onClick={() => toggleSection('returns')}><p>Easy exchanges within 7 days of delivery on unworn pieces with original tags attached.</p></ReferenceAccordion>
          <ReferenceAccordion title="Care instructions" open={openSection === 'care'} onClick={() => toggleSection('care')}><p>{product.details[3] ?? 'Store folded in a cool, dry place and dry clean only.'}</p></ReferenceAccordion>
        </div>
      </section>
    </div>
    {zoomOpen && <div className="reference-lightbox" role="dialog" aria-modal="true" onClick={() => setZoomOpen(false)}><button onClick={() => setZoomOpen(false)} aria-label="Close image"><X /></button><img src={product.gallery[selectedImage]} alt={product.name} /></div>}
  </div>;
}

type ReferenceAccordionProps = { title: string; open: boolean; onClick: () => void; children: ReactNode };
function ReferenceAccordion({ title, open, onClick, children }: ReferenceAccordionProps) { return <div className={`reference-accordion ${open ? 'is-open' : ''}`}><button onClick={onClick}><span>{title}</span>{open ? <span>−</span> : <ChevronDown size={15} />}</button>{open && <div className="reference-accordion-content">{children}</div>}</div>; }
