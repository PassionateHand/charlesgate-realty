import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Slash } from 'lucide-react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronRight,
  ForwardIcon,
  Instagram,
  LineChart,
  MapPin,
  Menu,
  X,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  VeganIcon,
} from "lucide-react";
import "./style.css";

const services = [
  "Residential Sales",
  "Commercial Property",
  "Land & Development",
  "Property Investment",
  "Leasing & Management",
  "Market Analysis",
];
const homes = [
  [
    "The Eko Residence",
    "Victoria Island, Lagos",
    "₦185,000,000",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
    "4 BED · 4 BATH",
  ],
  [
    "Palm Grove Terraces",
    "Lekki Phase 1, Lagos",
    "₦92,000,000",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
    "3 BED · 3 BATH",
  ],
  [
    "The Haven at Ikoyi",
    "Ikoyi, Lagos",
    "₦320,000,000",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
    "5 BED · 5 BATH",
  ],
];
const shots = [
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=85",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=85",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2200&q=85",
];
function App() {
  const [slide, setSlide] = useState(0),
    [toast, setToast] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setSlide((v) => (v + 1) % shots.length), 6500);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const t = setTimeout(() => setToast(true), 1800);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      
      <main id="top">
        <section className="hero">

          <header className="nav">
        <a href="#top" className="brand">
          <img src="/charlesgate-logo.jpg" />
          <span>
            CHARLESGATE<small>REALTY · LAGOS</small>
          </span>
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#listings" onClick={() => setMenuOpen(false)}>Properties</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
        </nav>


         <a className="nav-cta" href="https://wa.me/2347036187924">
          Let’s talk <ArrowUpRight size={16} />
        </a>


        <button
          className="menu"
          onClick={() => setMenuOpen(prev => !prev)}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      
             <div className="hero-orb">
                     <div className="hero-bg">
              {shots.map((image, i) => (
                <div
                  key={i}
                  className={`hero-slide ${slide === i ? "active" : ""}`}
                  style={{
                    backgroundImage: `
                      linear-gradient(90deg,#0b0b0a 4%,#0b0b0ae8 37%,#0b0b0a70 72%,#0b0b0a82),
                      linear-gradient(0deg,#0b0b0a 0%,transparent 32%),
                      url('${image}')
                    `,
                  }}
                />
              ))}
            </div>

          <div className="hero-content">
            <div className="eyebrow">
              <i /> YOUR NEXT CHAPTER STARTS HERE
            </div>
            <h1>
              Find your place in
              <br />
               <em>Lagos.</em>
            </h1>
            <p>
              Thoughtful real estate guidance for the way you want to live,
              invest, and grow.
            </p>
            <div className="hero-actions">
              <a className="gold-button" href="#listings">
                Explore opportunities <ArrowRight size={17} />
              </a>
              <a className="text-link" href="#about">
                Discover Charlesgate <ArrowDownRight size={16} />
              </a>
            </div>
            <div className="hero-proof">
              <div className="stars">★★★★★</div>
              <span>
                <b>5.0</b> · 9 client reviews
              </span>
              <span className="proof-divider" />
              <span>Trusted across Lagos</span>
            </div>
          </div>
         
          <div className="hero-note glass">
            <span className="note-icon">
              <MapPin size={16} />
            </span>
            <div>
              <b>Rooted in Lagos</b>
              <small>Here for what’s next.</small>
            </div>
          </div>


          <a className="scroll" href="#about">
            SCROLL TO EXPLORE <span />
          </a>
          <div className="hero-index">
            0{slide + 1} <i /> 0{shots.length}
          </div>
          <div className="hero-dots">
            {shots.map((_, i) => (
              <button
                onClick={() => setSlide(i)}
                className={i === slide ? "active" : ""}
                aria-label={`Show hero image ${i + 1}`}
                key={i}
              />
            ))}
          </div>
             </div>
        
          
        </section>

        <section className="intro section" id="about">
          <div className="intro-kicker">
            <span>01 / WHO WE ARE</span>
            <div className="line" />
          </div>
          <div className="intro-grid">
            <div>
              <h2>
                More than property.
                <br />
                <em>A better way forward.</em>
              </h2>
            </div>
            <div className="intro-copy">
              <p>
                At Charlesgate Realty, real estate is personal. We bring local
                insight, clear advice, and genuine care to every move—so you can
                make your next one with confidence.
              </p>
              <a href="https://wa.me/2347036187924" className="circle-link">
                Talk to our team{" "}
                <span>
                  <ArrowUpRight size={17} />
                </span>
              </a>
            </div>
          </div>
          <div className="stats">
            <div>
              <b>
                5.0<span>★</span>
              </b>
              <small>CLIENT RATING</small>
            </div>
            <div>
              <b>9</b>
              <small>VERIFIED REVIEWS</small>
            </div>
            <div>
              <b>RC 8854588</b>
              <small>REGISTERED & READY</small>
            </div>
          </div>
        </section>
        <section className="services section" id="services">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i /> WHAT WE DO
              </div>
              <h2>
                Good moves
                <br />
                <em>start with good advice.</em>
              </h2>
            </div>
            <p>
              Whether you’re finding a first home or planning your next
              investment, we’re here to make the details feel simple.
            </p>
          </div>
          <div className="service-grid">
            {services.map((s, i) => (
              <a
                href="https://wa.me/2347036187924"
                className="service-card"
                key={s}
              >
                <span className="service-no">0{i + 1}</span>
                <span className="service-icon">
                  {i === 0 ? (
                    <Building2 />
                  ) : i === 3 ? (
                    <Sparkles />
                  ) : (
                    <ShieldCheck />
                  )}
                </span>
                <h3>{s}</h3>
                <span className="service-arrow">
                  <ArrowUpRight size={18} />
                </span>
                <div className="card-glow" />
              </a>
            ))}
          </div>
          <div className="service-foot">
            <span>THE RIGHT PROPERTY. THE RIGHT PARTNER.</span>
            <a href="https://wa.me/2347036187924">
              See how we can help <ArrowRight size={15} />
            </a>
          </div>
        </section>
        <section className="listings section" id="listings">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i /> SELECTED FOR YOU
              </div>
              <h2>
                Find a place
                <br />
                <em>to call yours.</em>
              </h2>
            </div>
            <p>
              Available homes and investment opportunities, selected with care
              across Lagos.
            </p>
          </div>
          <div className="property-grid">
            {homes.map(([name, loc, price, img, detail], i) => (
              <article className="property-card" key={name}>
                <div
                  className="property-photo"
                  style={{ backgroundImage: `url('${img}')` }}
                >
                  <span>FOR SALE</span>
                  <small>0{i + 1} / 03</small>
                </div>
                <div className="property-info">
                  <div>
                    <h3>{name}</h3>
                    <p>
                      <MapPin size={13} /> {loc}
                    </p>
                  </div>
                  <b>{price}</b>
                  <div className="property-bottom">
                    {detail}
                    <a
                      href={`https://wa.me/2347036187924?text=${encodeURIComponent(`I'm interested in ${name}`)}`}
                    >
                      Enquire <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="projects section" id="projects">
          <div className="projects-photo" />
          <div className="projects-copy">
            <div className="eyebrow">
              <i /> DEVELOPED WITH PURPOSE
            </div>
            <h2>
              Built for the
              <br />
              <em>life you imagine.</em>
            </h2>
            <p>
              Explore our upcoming residential collection: considered spaces,
              beautiful finishes, and a location made for living well.
            </p>
            <div className="project-label">
              <span>FEATURED PROJECT</span>
              <b>Charlesgate Residences</b>
              <small>Lekki · Lagos · Coming soon</small>
            </div>
            <a
              className="gold-button"
              href="https://wa.me/2347036187924?text=Tell%20me%20about%20Charlesgate%20Residences"
            >
              Register your interest <ArrowRight size={17} />
            </a>
          </div>
        </section>
        <section className="ceo section">
          <div className="ceo-frame">
            <div className="ceo-placeholder">
              <span>LEADERSHIP · CHARLESGATE REALTY</span>
            </div>
            <div className="ceo-caption">LEADERSHIP / 01</div>
          </div>
          <div className="ceo-copy">
            <div className="eyebrow">
              <i /> A NOTE FROM OUR CEO
            </div>
            <h2>
              People first.
              <br />
              <em>Always.</em>
            </h2>
            <p>
              “Every property decision is a meaningful step in someone’s story.
              Our commitment is to make that step clear, considered, and full of
              possibility.”
            </p>
            <div className="ceo-sign">
              <b>Chief Executive Officer</b>
              <span>Charlesgate Realty</span>
            </div>
          </div>

          <div><img src="https://res.cloudinary.com/dzzl28aef/image/upload/ar_1:1,c_auto/Gemini_Generated_Image_2_gnddzs.png"  className="ceo-logo"/></div>
        </section>
        <section className="statement" id="why">
          <div className="statement-image" />
          <div className="statement-content">
            <div className="eyebrow">
              <i /> THE CHARLESGATE DIFFERENCE
            </div>
            <h2>
              Make your move
              <br />
              with <em>confidence.</em>
            </h2>
            <p>
              Clear communication. Local knowledge. A partner who’s with you
              from the first conversation to the keys in your hand.
            </p>
            <ul>
              <li>
                <Check />
                Personal guidance at every step
              </li>
              <li>
                <Check />
                Lagos market knowledge you can trust
              </li>
              <li>
                <Check />A focus on your long-term goals
              </li>
            </ul>
            <a className="gold-button" href="https://wa.me/2347036187924">
              Get to know us <ArrowRight size={17} />
            </a>
          </div>
        </section>
        <section className="testimonials section" id="testimonials">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i /> KIND WORDS, REAL TRUST
              </div>
              <h2>
                Stories from
                <br />
                <em>our clients.</em>
              </h2>
            </div>
            <div className="review-rating">
              <span>★★★★★</span>
              <b>5.0 / 5.0</b>
              <small>9 Google reviews</small>
            </div>
          </div>
          <div className="testimonial-grid">
            <article>
              <Quote />
              <div className="stars">★★★★★</div>
              <p>
                “The team made the entire process feel clear and personal. I
                felt supported from the first call through to closing.”
              </p>
              <b>Charlesgate client</b>
              <small>HOME BUYER · LAGOS</small>
            </article>
            <article>
              <Quote />
              <div className="stars">★★★★★</div>
              <p>
                “Professional, responsive, and thoughtful. Their local knowledge
                helped us find the right investment.”
              </p>
              <b>Charlesgate client</b>
              <small>PROPERTY INVESTOR</small>
            </article>
            <article>
              <Quote />
              <div className="stars">★★★★★</div>
              <p>
                “A genuinely smooth experience. Every question was answered and
                every detail handled with care.”
              </p>
              <b>Charlesgate client</b>
              <small>PROPERTY OWNER · LAGOS</small>
            </article>
          </div>
        </section>
        <section className="cta">
          <div className="cta-orb" />
          <div className="eyebrow">
            <i /> READY WHEN YOU ARE
          </div>
          <h2>
            Your next move
            <br />
            starts <em>right here.</em>
          </h2>
          <p>
            Tell us what you’re looking for. We’ll help you take the next step.
          </p>
          <a className="gold-button" href="https://wa.me/2347036187924">
            Chat with us on WhatsApp <ArrowUpRight size={17} />
          </a>
          <span className="cta-phone">
            <Phone size={14} /> +234 703 935 2227
          </span>
        </section>
      </main>
      <footer>
        <a href="#top" className="brand">
          <img src="/charlesgate-logo.jpg" />
          <span>
            CHARLESGATE<small>REALTY · LAGOS</small>
          </span>
        </a>
        <p>Buy · Invest · Own with confidence</p>
        <div className="footer-right">
          <span>Muri Okunola Street · Eti-Osa, Lagos</span>
          <a href="https://wa.me/2347036187924">
            WHATSAPP <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="socials">
          <a href="https://www.instagram.com/charlesgate_realty/" aria-label="Instagram">
            <Instagram size={16} /> Instagram
          </a>
          <a href="https://facebook.com/" aria-label="Facebook">
            Facebook <ArrowUpRight size={13} />
          </a>
          <a href="https://linkedin.com/" aria-label="LinkedIn">
            LinkedIn <ArrowUpRight size={13} />
          </a>
        </div>
        <div className="copyright">
          © 2025 Charlesgate Realty. All rights reserved.{" "}
          <span>RC: 8854588</span>
        </div>
      </footer>
      
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
