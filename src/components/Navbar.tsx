import { Heart, Menu, Search, ShoppingBag, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import logo from '@/assets/logo/logo (2).png';

type NavbarProps = {
  cartCount: number;
  wishlistCount: number;
  onSearch: (term: string) => void;
};

export function Navbar({ cartCount, wishlistCount, onSearch }: NavbarProps) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState('');
  const isProductPage = location.pathname.startsWith('/product/');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(term);
    setSearchOpen(false);
  };

  return (
    <>
      <header className={`site-header ${scrolled || location.pathname !== '/' ? 'is-scrolled' : ''} ${isProductPage ? 'product-site-header' : ''}`}>
        <div className="nav-shell">
          <nav className="desktop-nav nav-left" aria-label="Primary navigation">
            {isProductPage && <button className="product-menu-trigger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Open menu"><Menu size={16} /></button>}
            {isProductPage ? <>
              <Link to="/">Home</Link>
              <Link to="/shop/collections">Best sellers</Link>
              <Link to="/shop/new-arrivals">New arrivals</Link>
            </> : <>
              <Link to="/">Home</Link>
              <div className="nav-dropdown">
                <Link to="/shop/lehengas">Lehengas <ChevronDown size={13} /></Link>
                <div className="dropdown-panel">
                  <span className="eyebrow">The occasion edit</span>
                  <Link to="/shop/lehengas?occasion=Bridal">Bridal heirlooms</Link>
                  <Link to="/shop/lehengas?occasion=Wedding">Wedding guest</Link>
                  <Link to="/shop/lehengas?occasion=Festive">Festive colour</Link>
                </div>
              </div>
              <div className="nav-dropdown">
                <Link to="/shop/kurtis">Kurtis <ChevronDown size={13} /></Link>
                <div className="dropdown-panel">
                  <span className="eyebrow">Everyday, elevated</span>
                  <Link to="/shop/kurtis?occasion=Everyday">Daily edits</Link>
                  <Link to="/shop/kurtis?occasion=Festive">Festive kurtas</Link>
                  <Link to="/shop/kurtis?sort=price">Under ₹5,000</Link>
                </div>
              </div>
              <Link to="/shop/new-arrivals">New arrivals</Link>
              <Link to="/shop/collections">Collections</Link>
            </>}
          </nav>

          <Link to="/" className="brand-mark" aria-label="Rajshree home">
            <img src={logo} alt="Rajshree" />
            <span>RAJSHREE</span>
          </Link>

          <div className="nav-actions">
            <button className="icon-button search-trigger" onClick={() => setSearchOpen(true)} aria-label="Search"><Search size={18} /></button>
            <Link to="/wishlist" className="icon-button count-icon" aria-label="Wishlist"><Heart size={18} /><span>{wishlistCount}</span></Link>
            <Link to="/cart" className="icon-button count-icon" aria-label="Shopping bag"><ShoppingBag size={18} /><span>{cartCount}</span></Link>
            <button className="icon-button mobile-menu-trigger" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'}>{mobileOpen ? <X size={21} /> : <Menu size={21} />}</button>
          </div>
        </div>
        {mobileOpen && <div className="mobile-menu">
          <Link to="/">Home</Link><Link to="/shop/lehengas">Lehengas</Link><Link to="/shop/kurtis">Kurtis</Link><Link to="/shop/new-arrivals">New arrivals</Link><Link to="/shop/collections">Collections</Link>
          <div className="mobile-menu-footer"><Link to="/wishlist">Wishlist ({wishlistCount})</Link><Link to="/cart">Bag ({cartCount})</Link></div>
        </div>}
      </header>

      {searchOpen && <div className="search-overlay" role="dialog" aria-modal="true">
        <button className="search-close" onClick={() => setSearchOpen(false)} aria-label="Close search"><X /></button>
        <span className="eyebrow">Search the collection</span>
        <form onSubmit={submitSearch} className="search-form">
          <input autoFocus value={term} onChange={(event) => setTerm(event.target.value)} placeholder="Try ‘rose’, ‘kurti’ or ‘wedding’" />
          <button type="submit"><Search size={19} /> Search</button>
        </form>
        <p>Explore quiet luxury in colour, craft and movement.</p>
      </div>}
    </>
  );
}

