import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css";
import "swiper/css/pagination";
import "./index.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailReference } from "@/components/ProductDetailReference";
import { products, type Product } from "@/data/products";
import heroImage from "@/assets/images/hero.png";
import brideVideo from "@/assets/videos/l2.mp4";
import bridePoster from "@/assets/images/l2.jpg";
import l1Video from "./assets/videos/l3.mp4";
import l2Video from "./assets/videos/l1.mp4";
import k1Video from "./assets/videos/k2.mp4";
import danceVideo from "./assets/videos/l5.mp4";

const videoSources = import.meta.glob("/src/assets/videos/*", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const formatPrice = (value: number) => `₹${value.toLocaleString("en-IN")}`;
const readStorage = <T,>(key: string, fallback: T): T => {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
};

function AppShell() {
  const navigate = useNavigate();
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>("Rajshree-cart", []),
  );
  const [wishlist, setWishlist] = useState<Product[]>(() =>
    readStorage<Product[]>("Rajshree-wishlist", []),
  );
  const [toast, setToast] = useState("");

  useEffect(
    () => localStorage.setItem("Rajshree-cart", JSON.stringify(cart)),
    [cart],
  );
  useEffect(
    () => localStorage.setItem("Rajshree-wishlist", JSON.stringify(wishlist)),
    [wishlist],
  );
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const toggleWishlist = (product: Product) => {
    setWishlist((current) =>
      current.some((item) => item.id === product.id)
        ? current.filter((item) => item.id !== product.id)
        : [...current, product],
    );
    setToast(
      wishlist.some((item) => item.id === product.id)
        ? "Removed from your wishlist"
        : "Added to your wishlist",
    );
  };
  const addToCart = (product: Product, size: string, quantity = 1) => {
    setCart((current) => {
      const existing = current.find(
        (item) => item.product.id === product.id && item.size === size,
      );
      if (existing)
        return current.map((item) =>
          item === existing
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      return [...current, { product, size, quantity }];
    });
    setToast(`${product.name} is in your bag`);
  };
  const removeFromCart = (productId: string, size: string) =>
    setCart((current) =>
      current.filter(
        (item) => !(item.product.id === productId && item.size === size),
      ),
    );
  const updateQuantity = (productId: string, size: string, delta: number) =>
    setCart((current) =>
      current.map((item) =>
        item.product.id === productId && item.size === size
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item,
      ),
    );
  const search = (term: string) =>
    navigate(`/shop/collections?search=${encodeURIComponent(term)}`);

  return (
    <div className="app-shell">
      <Navbar
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onSearch={search}
      />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage wishlist={wishlist} onToggleWishlist={toggleWishlist} />
            }
          />
          <Route
            path="/shop/:category"
            element={
              <ShopPage wishlist={wishlist} onToggleWishlist={toggleWishlist} />
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetailReference
                wishlist={wishlist}
                onToggleWishlist={toggleWishlist}
                onAddToCart={addToCart}
              />
            }
          />
          <Route
            path="/wishlist"
            element={
              <WishlistPage
                wishlist={wishlist}
                onToggleWishlist={toggleWishlist}
                onAddToCart={addToCart}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <CartPage
                cart={cart}
                onUpdate={updateQuantity}
                onRemove={removeFromCart}
              />
            }
          />
          <Route
            path="/checkout"
            element={<CheckoutPage cart={cart} onClear={() => setCart([])} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <Check size={16} />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

type CartItem = { product: Product; size: string; quantity: number };
type CatalogProps = {
  wishlist: Product[];
  onToggleWishlist: (product: Product) => void;
};

type RevealProps = { children: ReactNode; className?: string; delay?: number };
function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function HomePage({ wishlist, onToggleWishlist }: CatalogProps) {
  const lehengaEdit = products.filter(
    (product) => product.category === "Lehengas",
  );
  const kurtiEdit = products.filter((product) => product.category === "Kurtis");
  const [newsletter, setNewsletter] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const categories = [
    {
      title: "The wedding edit",
      label: "For vows & celebrations",
      video: l1Video,
      link: "/shop/lehengas?occasion=Bridal",
    },
    {
      title: "Festive colour",
      label: "Light up the room",
      video: l2Video,
      link: "/shop/collections?occasion=Festive",
    },
    {
      title: "Everyday, elevated",
      label: "The kurti wardrobe",
      video: k1Video,
      link: "/shop/kurtis",
    },
  ];
  const submitNewsletter = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newsletter.includes("@")) return;
    localStorage.setItem("Rajshree-newsletter", newsletter);
    setSubscribed(true);
  };

  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="eyebrow hero-eyebrow">
            A new chapter in occasionwear
          </span>
          <h1>
            Elegance woven
            <br />
            <em>in every thread.</em>
          </h1>
          <p>
            Timeless Indian silhouettes, reimagined for the moments that matter.
          </p>
          <div className="hero-actions">
            <Link to="/shop/lehengas" className="button button-light">
              Explore lehengas <ArrowRight size={16} />
            </Link>
            <Link to="/shop/kurtis" className="text-link light-link">
              Discover kurtis <ArrowRight size={15} />
            </Link>
          </div>
        </div>
        <div className="hero-bottom">
          <span>01 — 03</span>
          <span className="scroll-label">
            <ArrowDown size={14} /> Scroll to discover
          </span>
          <span>Crafted in India</span>
        </div>
      </section>

      <section className="intro section-shell">
        <Reveal className="intro-copy">
          <span className="eyebrow">The Rajshree point of view</span>
          <h2>
            A little more
            <br />
            <em>magic,</em> every day.
          </h2>
          <p>
            Rajshree brings together the poetry of Indian craftsmanship and a
            modern, effortless way of dressing. From heirloom lehengas to
            everyday kurtis, every piece is made to become part of your story.
          </p>
          <Link to="/shop/collections" className="text-link">
            Explore our story <ArrowRight size={15} />
          </Link>
        </Reveal>
        <Reveal className="intro-visual" delay={0.1}>
          <div className="portrait-frame">
            <video
              src={danceVideo}
              aria-label="pink-girl"
              autoPlay
              loop
              muted
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
          <div className="intro-caption">
            <span>01</span>
            <span>
              Crafted slowly
              <br />
              worn beautifully
            </span>
          </div>
        </Reveal>
      </section>

      <section className="video-story">
        <div className="section-shell story-heading">
          <Reveal>
            <span className="eyebrow">From the atelier</span>
            <h2>
              Where tradition meets
              <br />
              <em>modern grace.</em>
            </h2>
          </Reveal>
          <p>
            Textures you can feel, movement you can remember. Step into the
            world behind the collection.
          </p>
        </div>
        <div className="video-grid section-shell">
          <Reveal className="video-card video-tall">
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={heroImage}
              src={videoSources["/src/assets/videos/l6.mp4"]}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            <div className="video-caption">
              <span>01 / Movement</span>
              <strong>The art of the drape</strong>
            </div>
          </Reveal>
          <Reveal className="video-card video-wide" delay={0.1}>
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="https://images.pexels.com/photos/35521738/pexels-photo-35521738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              src={videoSources["/src/assets/videos/k1.mp4"]}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            <div className="video-caption">
              <span>02 / Everyday</span>
              <strong>Softness in motion</strong>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="collection-section section-shell">
        <div className="section-header">
          <div>
            <span className="eyebrow">New season / occasion</span>
            <h2>
              The lehenga <em>edit.</em>
            </h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Custom < and > Arrow Buttons */}
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                type="button"
                className="lehenga-prev"
                aria-label="Previous lehenga"
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "1px solid #d4cfc7",
                  background: "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="lehenga-next"
                aria-label="Next lehenga"
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "1px solid #d4cfc7",
                  background: "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <Link to="/shop/lehengas" className="text-link">
              View all lehengas <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".lehenga-prev",
            nextEl: ".lehenga-next",
          }}
          spaceBetween={24}
          slidesPerView={1.2}
          slidesPerGroup={1} // Moves 1 card at a time on each arrow click
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
        >
          {lehengaEdit.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard
                product={product}
                isWishlisted={wishlist.some((item) => item.id === product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="category-band section-shell">
        <div className="section-header">
          <div>
            <span className="eyebrow">Curated for your calendar</span>
            <h2>
              Shop by <em>occasion.</em>
            </h2>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <Reveal
              key={category.title}
              className={`category-card category-${index + 1}`}
              delay={index * 0.06}
            >
              <Link to={category.link}>
                <video
                  src={category.video}
                  aria-label={category.title}
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div className="category-shade" />
                <div className="category-copy">
                  <span>{category.label}</span>
                  <h3>{category.title}</h3>
                  <span className="category-arrow">
                    Explore <ArrowUpRightIcon />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="kurti-band">
        <div className="section-shell">
          <div className="section-header">
            <div>
              <span className="eyebrow">The everyday collection</span>
              <h2>
                Easy elegance,
                <br />
                <em>always.</em>
              </h2>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              {/* Custom < and > Arrow Buttons */}
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  className="kurti-prev"
                  aria-label="Previous kurti"
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "50%",
                    border: "1px solid #d4cfc7",
                    background: "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="kurti-next"
                  aria-label="Next kurti"
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "50%",
                    border: "1px solid #d4cfc7",
                    background: "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <Link to="/shop/kurtis" className="text-link">
                Shop kurtis <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: ".kurti-prev",
              nextEl: ".kurti-next",
            }}
            spaceBetween={24}
            slidesPerView={1.2}
            slidesPerGroup={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
          >
            {kurtiEdit.map((product) => (
              <SwiperSlide key={product.id}>
                <ProductCard
                  product={product}
                  isWishlisted={wishlist.some((item) => item.id === product.id)}
                  onToggleWishlist={onToggleWishlist}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <div
        style={{ height: "150px", background: "white", width: "100%" }}
      ></div>
      <section className="offer-banner section-shell">
        <div
          className="offer-image"
          style={{
            width: "100%",
            minHeight: "400px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <video
            src={brideVideo}
            poster={bridePoster}
            aria-label="Bride wearing a vibrant lehenga"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
        <div className="offer-copy">
          <span className="eyebrow">A little something for you</span>
          <h2>
            Celebrate every
            <br />
            <em>beautiful</em> moment.
          </h2>
          <p>
            Enjoy 20% off your first Rajshree order and find your next forever
            piece.
          </p>
          <Link to="/shop/collections" className="button button-dark">
            Shop the edit <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="reviews-section section-shell">
        <div className="section-header">
          <div>
            <span className="eyebrow">Kind words</span>
            <h2>
              Loved stories,
              <br />
              <em>beautifully worn.</em>
            </h2>
          </div>
          <div className="review-stars">
            <Star size={14} fill="currentColor" /> 4.9 / 5 from our community
          </div>
        </div>
        <Swiper
          modules={[Autoplay, Pagination]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            700: { slidesPerView: 2 },
            1040: { slidesPerView: 3 },
          }}
          className="review-swiper"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.name}>
              <div className="review-card">
                <div className="review-top">
                  <div className="avatar">{review.name.charAt(0)}</div>
                  <div>
                    <strong>{review.name}</strong>
                    <span>{review.city}</span>
                  </div>
                  <div className="stars">★★★★★</div>
                </div>
                <p>“{review.text}”</p>
                <span className="review-product">
                  Purchased · {review.product}
                </span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="newsletter-editorial section-shell">
        <div className="newsletter-card">
          <span className="eyebrow">Private Atelier Invitations</span>
          <h2>
            Stay <em>in bloom.</em>
          </h2>
          <p>
            Receive early access to bridal drops, private trunk-show previews,
            and styling notes curated for your celebration calendar.
          </p>

          {subscribed ? (
            <div className="newsletter-success">
              <Check size={16} /> You’re on the guest list. Welcome to Rajshree.
            </div>
          ) : (
            <form onSubmit={submitNewsletter} className="newsletter-box">
              <input
                type="email"
                value={newsletter}
                onChange={(event) => setNewsletter(event.target.value)}
                placeholder="Enter your email address"
                required
              />
              <button type="submit" className="button button-dark">
                Join the list <ArrowRight size={14} />
              </button>
            </form>
          )}

          <span className="newsletter-note">
            Complimentary 10% privilege on your first bespoke order ·
            Unsubscribe anytime
          </span>
        </div>
      </section>
    </>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={15} />;
}
const reviews = [
  {
    name: "Ananya Mehta",
    city: "Mumbai",
    product: "Gulbahar Rose Lehenga",
    text: "The details are even more beautiful in person. I felt so effortlessly myself in it.",
  },
  {
    name: "Rhea Kapoor",
    city: "Delhi",
    product: "Neel Bagh Chikankari Kurti",
    text: "The kind of kurti that makes getting dressed feel easy. The fit and fabric are perfect.",
  },
  {
    name: "Meera Shah",
    city: "Bengaluru",
    product: "Noor Champagne Lehenga",
    text: "A true heirloom piece. The team helped with sizing and it arrived beautifully packed.",
  },
];

function ShopPage({ wishlist, onToggleWishlist }: CatalogProps) {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("search")?.toLowerCase() ?? "";
  const occasion = searchParams.get("occasion");
  const isKurti = category === "kurtis";
  const title =
    category === "new-arrivals"
      ? "New arrivals"
      : category === "collections"
        ? "The Rajshree collection"
        : isKurti
          ? "Everyday elegance"
          : "The lehenga edit";
  const [sort, setSort] = useState(
    searchParams.get("sort") === "price" ? "price" : "featured",
  );
  const [filterOpen, setFilterOpen] = useState(false);
  const [color, setColor] = useState("All");
  const filtered = useMemo(() => {
    let list = products.filter((product) =>
      category === "collections" || category === "new-arrivals"
        ? true
        : product.category === (isKurti ? "Kurtis" : "Lehengas"),
    );
    if (category === "new-arrivals")
      list = list.filter((product) => product.badge === "New Arrival");
    if (query)
      list = list.filter((product) =>
        `${product.name} ${product.category} ${product.color}`
          .toLowerCase()
          .includes(query),
      );
    if (occasion)
      list = list.filter((product) => product.occasion === occasion);
    if (color !== "All")
      list = list.filter((product) => product.color === color);
    if (sort === "price") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-high")
      list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, color, isKurti, occasion, query, sort]);
  const colors = [
    ...new Set(
      products
        .filter(
          (product) => product.category === (isKurti ? "Kurtis" : "Lehengas"),
        )
        .map((product) => product.color),
    ),
  ];
  return (
    <div className="listing-page section-shell">
      <div className="listing-intro">
        <span className="eyebrow">
          Rajshree /{" "}
          {isKurti ? "The kurti collection" : "The occasion collection"}
        </span>
        <h1>
          {title.includes(" ") ? (
            <>
              {title.split(" ")[0]}{" "}
              <em>{title.split(" ").slice(1).join(" ")}</em>
            </>
          ) : (
            title
          )}
        </h1>
        <p>
          {query
            ? `Showing results for “${query}”`
            : "Thoughtful silhouettes, considered details, and the feeling of finding the one."}
        </p>
      </div>
      <div className="listing-toolbar">
        <span>{filtered.length} pieces</span>
        <div className="toolbar-actions">
          <button
            className="filter-toggle"
            onClick={() => setFilterOpen(!filterOpen)}
          >
            <Sparkles size={15} /> Filter {color !== "All" && "(1)"}
          </button>
          <label>
            Sort by{" "}
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>
      {filterOpen && (
        <div className="filter-panel">
          <span>Colour</span>
          <button
            className={color === "All" ? "selected" : ""}
            onClick={() => setColor("All")}
          >
            All
          </button>
          {colors.map((item) => (
            <button
              key={item}
              className={color === item ? "selected" : ""}
              onClick={() => setColor(item)}
            >
              {item}
            </button>
          ))}
        </div>
      )}
      <div className="product-grid listing-grid">
        {filtered.length ? (
          filtered.map((product, index) => (
            <Reveal key={product.id} delay={(index % 4) * 0.04}>
              <ProductCard
                product={product}
                isWishlisted={wishlist.some((item) => item.id === product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            </Reveal>
          ))
        ) : (
          <div className="empty-state">
            <Search size={24} />
            <h3>No pieces found</h3>
            <p>Try another search or explore the full collection.</p>
            <Link to="/shop/collections" className="text-link">
              View all pieces <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function WishlistPage({
  wishlist,
  onToggleWishlist,
  onAddToCart,
}: CatalogProps & {
  onAddToCart: (product: Product, size: string, quantity?: number) => void;
}) {
  return (
    <div className="listing-page section-shell">
      <div className="listing-intro">
        <span className="eyebrow">Your saved pieces</span>
        <h1>
          Wishlist <em>edits.</em>
        </h1>
        <p>Keep the pieces you love close until the moment feels right.</p>
      </div>
      {wishlist.length ? (
        <div className="product-grid listing-grid">
          {wishlist.map((product) => (
            <div key={product.id} className="wishlist-card">
              <ProductCard
                product={product}
                isWishlisted
                onToggleWishlist={onToggleWishlist}
              />
              <button
                className="wishlist-add"
                onClick={() => onAddToCart(product, product.sizes[0])}
              >
                <ShoppingBag size={14} /> Move to bag
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state wishlist-empty">
          <Heart size={27} />
          <h3>Your wishlist is waiting</h3>
          <p>Save pieces you love and they’ll appear here.</p>
          <Link to="/shop/collections" className="button button-dark">
            Explore the collection
          </Link>
        </div>
      )}
    </div>
  );
}

function CartPage({
  cart,
  onUpdate,
  onRemove,
}: {
  cart: CartItem[];
  onUpdate: (productId: string, size: string, delta: number) => void;
  onRemove: (productId: string, size: string) => void;
}) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  return (
    <div className="cart-page section-shell">
      <div className="listing-intro compact">
        <span className="eyebrow">Rajshree / Your selections</span>
        <h1>
          Your <em>bag.</em>
        </h1>
      </div>
      {cart.length ? (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div
                className="cart-item"
                key={`${item.product.id}-${item.size}`}
              >
                <img src={item.product.image} alt={item.product.name} />
                <div className="cart-item-copy">
                  <Link to={`/product/${item.product.id}`}>
                    {item.product.name}
                  </Link>
                  <span>Size {item.size}</span>
                  <span className="cart-price">
                    {formatPrice(item.product.price)}
                  </span>
                  <div className="quantity">
                    <button
                      onClick={() => onUpdate(item.product.id, item.size, -1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => onUpdate(item.product.id, item.size, 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <button
                  className="remove-button"
                  onClick={() => onRemove(item.product.id, item.size)}
                  aria-label={`Remove ${item.product.name}`}
                >
                  <X size={17} />
                </button>
              </div>
            ))}
          </div>
          <aside className="order-summary">
            <span className="eyebrow">Order summary</span>
            <div>
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <div>
              <span>Shipping</span>
              <span className="free-shipping">Complimentary</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <Link to="/checkout" className="button button-dark full-button">
              Proceed to checkout <ArrowRight size={16} />
            </Link>
            <Link to="/shop/collections" className="continue-link">
              Continue shopping
            </Link>
          </aside>
        </div>
      ) : (
        <div className="empty-state">
          <ShoppingBag size={27} />
          <h3>Your bag is feeling light</h3>
          <p>Find something beautiful to bring home.</p>
          <Link to="/shop/collections" className="button button-dark">
            Explore the collection
          </Link>
        </div>
      )}
    </div>
  );
}

function CheckoutPage({
  cart,
  onClear,
}: {
  cart: CartItem[];
  onClear: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pin: "",
  });
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const update = (key: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));
  const placeOrder = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    onClear();
  };
  if (!cart.length && !submitted)
    return (
      <div className="empty-state section-shell page-empty">
        <ShoppingBag size={27} />
        <h3>Your checkout bag is empty</h3>
        <Link to="/shop/collections" className="text-link">
          Continue shopping <ArrowRight size={15} />
        </Link>
      </div>
    );
  return (
    <div className="checkout-page section-shell">
      {submitted ? (
        <div className="confirmation">
          <div className="confirmation-icon">
            <Check />
          </div>
          <span className="eyebrow">
            Thank you, {form.name.split(" ")[0] || "lovely"}
          </span>
          <h1>
            Your order is
            <br />
            <em>on its way.</em>
          </h1>
          <p>
            We’ve saved your order for demonstration. A confirmation would be
            sent to {form.email || "your email"}.
          </p>
          <strong>Order Rajshree-2026-1842</strong>
          <Link to="/" className="button button-dark">
            Return home
          </Link>
        </div>
      ) : (
        <>
          <div className="listing-intro compact">
            <span className="eyebrow">Rajshree / Secure checkout</span>
            <h1>
              Almost <em>home.</em>
            </h1>
          </div>
          <div className="checkout-layout">
            <form className="checkout-form" onSubmit={placeOrder}>
              <h2>Delivery details</h2>
              <div className="form-grid">
                <label>
                  Full name
                  <input
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    required
                  />
                </label>
                <label>
                  Email address
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    required
                  />
                </label>
                <label>
                  Mobile number
                  <input
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    required
                  />
                </label>
                <label>
                  PIN code
                  <input
                    value={form.pin}
                    onChange={(event) => update("pin", event.target.value)}
                    required
                  />
                </label>
                <label className="wide">
                  Address
                  <input
                    value={form.address}
                    onChange={(event) => update("address", event.target.value)}
                    required
                  />
                </label>
                <label>
                  City
                  <input
                    value={form.city}
                    onChange={(event) => update("city", event.target.value)}
                    required
                  />
                </label>
                <label>
                  State
                  <input
                    value={form.state}
                    onChange={(event) => update("state", event.target.value)}
                    required
                  />
                </label>
              </div>
              <button type="submit" className="button button-dark full-button">
                Place demo order <ArrowRight size={16} />
              </button>
              <p className="checkout-note">
                This is a frontend demo. No payment will be collected.
              </p>
            </form>
            <aside className="order-summary checkout-summary">
              <span className="eyebrow">In your bag</span>
              {cart.map((item) => (
                <div
                  className="checkout-product"
                  key={`${item.product.id}-${item.size}`}
                >
                  <img src={item.product.image} alt={item.product.name} />
                  <div>
                    <span>{item.product.name}</span>
                    <small>
                      Size {item.size} · Qty {item.quantity}
                    </small>
                  </div>
                  <strong>
                    {formatPrice(item.product.price * item.quantity)}
                  </strong>
                </div>
              ))}
              <div className="summary-total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}

function NotFound() {
  return (
    <div className="empty-state section-shell page-empty">
      <Sparkles size={27} />
      <h3>That page has wandered off</h3>
      <p>Let’s take you back to something beautiful.</p>
      <Link to="/" className="button button-dark">
        Return home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
