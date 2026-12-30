import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo/logo (2).png";
import footerBg from "@/assets/images/FOOTER.webp";

const CONTACT = {
  address: "14 Heritage Lane, Jaipur, Rajasthan",
  phone: "+91 98765 43210",
  email: "hello@rajshreeethnic.in",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
};

export function Footer() {
  return (
    <footer
      className="site-footer"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(32, 18, 16, 0.92) 48%, rgba(32, 18, 16, 0.45) 100%), url(${footerBg})`,
      }}
    >
      <div className="footer-top">
        {/* Brand Column */}
        <div className="footer-brand">
          <img src={logo} alt="Rajshree" />
          <span>RAJSHREE</span>
          <p>
            Timeless Indian occasionwear, crafted slowly for the moments you
            will remember and the stories you will retell.
          </p>
          <div className="socials">
            {CONTACT.instagram && (
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
            )}
            {CONTACT.facebook && (
              <a
                href={CONTACT.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
            )}
            {CONTACT.email && (
              <a href={`mailto:${CONTACT.email}`} aria-label="Email">
                <Mail size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Collections Column */}
        <div className="footer-column">
          <span className="footer-label">Collections</span>
          <Link to="/shop/lehengas">Lehengas</Link>
          <Link to="/shop/kurtis">Kurtis</Link>
          <Link to="/shop/new-arrivals">New Arrivals</Link>
          <Link to="/shop/collections">All Pieces</Link>
        </div>

        {/* Policies & Support Column */}
        <div className="footer-column">
          <span className="footer-label">Customer Care</span>
          <Link to="/info/about">About Us</Link>
          <Link to="/info/shipping">Shipping Policy</Link>
          <Link to="/info/refund">Returns &amp; Exchanges</Link>
          <Link to="/info/privacy">Privacy Policy</Link>
          <Link to="/info/terms">Terms of Service</Link>
        </div>

        {/* Contact & Atelier Note Column */}
        <div className="footer-note">
          <span className="eyebrow">Visit or write to us</span>
          <p>Thoughtful silhouettes, tailored for celebrations near and far.</p>
          <div
            style={{
              display: "grid",
              gap: "8px",
              marginBottom: "18px",
              fontSize: "12px",
              color: "var(--muted)",
            }}
          >
            {CONTACT.address && (
              <span
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <MapPin size={14} color="var(--rose-deep)" /> {CONTACT.address}
              </span>
            )}
            {CONTACT.phone && (
              <a
                href={`tel:${CONTACT.phone}`}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <Phone size={14} color="var(--rose-deep)" /> {CONTACT.phone}
              </a>
            )}
            {CONTACT.email && (
              <a
                href={`mailto:${CONTACT.email}`}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <Mail size={14} color="var(--rose-deep)" /> {CONTACT.email}
              </a>
            )}
          </div>
          <Link to="/info/contact">
            Get in touch <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Rajshree Ethnic. All rights reserved.
        </span>
        <div>
          <Link to="/info/privacy">Privacy</Link>
          <Link to="/info/terms">Terms</Link>
          <span className="payment-icons">
            UPI · Visa · Mastercard · NetBanking
          </span>
        </div>
      </div>
    </footer>
  );
}
