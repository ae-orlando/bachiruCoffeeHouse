import { useEffect, useMemo, useState } from "react";
import { CalendarCheck, Coffee, MapPin, Menu as MenuIcon, Phone, Send, ShoppingBag, X } from "lucide-react";
import { createBooking, getMenu, getReviews, sendContactMessage } from "./api/client";

const fallbackMenu = [
  {
    id: 1,
    name: "Barichu House Brew",
    category: "coffee",
    description: "Fresh filter coffee with bright Kenyan character.",
    price: 180,
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "coffee",
    description: "Espresso, steamed milk, and a soft foam finish.",
    price: 250,
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Breakfast Plate",
    category: "food",
    description: "Eggs, toast, fruit, and a hot drink pairing.",
    price: 520,
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80",
  },
];

const fallbackReviews = [
  { quote: "Amazing and incredible services.", author: "Google reviewer" },
  { quote: "A calm stop for coffee in Karatina with helpful staff.", author: "Local guest" },
  { quote: "Good place to meet, refresh, and continue the journey.", author: "Traveler" },
];

function currency(amount) {
  return `KSh ${amount.toLocaleString("en-KE")}`;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled || open ? "solid" : ""}`}>
      <a className="brand" href="#home" aria-label="Barichu Coffee House home">
        <span className="brand-mark">B</span>
        <span>
          <strong>Barichu Coffee House</strong>
          <small>Karatina</small>
        </span>
      </a>
      <nav className={`nav ${open ? "open" : ""}`} aria-label="Main navigation">
        <a href="#menu" onClick={() => setOpen(false)}>Menu</a>
        <a href="#visit" onClick={() => setOpen(false)}>Visit</a>
        <a href="#reviews" onClick={() => setOpen(false)}>Reviews</a>
        <a href="#booking" onClick={() => setOpen(false)}>Book</a>
      </nav>
      <button className="icon-button nav-toggle" type="button" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <MenuIcon size={22} />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="kicker">Open today until 8 pm · A2, Karatina</p>
        <h1>Barichu Coffee House</h1>
        <p>
          Fresh Barichu-grown coffee, quick cafe meals, and unhurried tables for farmers,
          travelers, friends, and everyday regulars.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#booking"><CalendarCheck size={19} /> Reserve a Table</a>
          <a className="button secondary" href="https://www.google.com/maps/search/?api=1&query=Barichu+Coffee+House+Karatina" target="_blank" rel="noreferrer">
            <MapPin size={19} /> Get Directions
          </a>
        </div>
        <dl className="hero-stats">
          <div><dt>4.0</dt><dd>Google rating</dd></div>
          <div><dt>48</dt><dd>reviews</dd></div>
          <div><dt>10m-2.5h</dt><dd>typical visit</dd></div>
        </dl>
      </div>
    </section>
  );
}

function MenuSection({ menu, order, setOrder }) {
  const [category, setCategory] = useState("all");
  const filteredMenu = category === "all" ? menu : menu.filter((item) => item.category === category);
  const total = order.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addItem = (item) => {
    setOrder((current) => {
      const existing = current.find((entry) => entry.id === item.id);
      if (existing) {
        return current.map((entry) => entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry);
      }
      return [...current, { ...item, quantity: 1 }];
    });
  };

  return (
    <section className="menu-section" id="menu">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Cafe menu</p>
          <h2>House favorites</h2>
        </div>
        <div className="filters" role="tablist" aria-label="Menu categories">
          {["all", "coffee", "food", "cold"].map((item) => (
            <button className={category === item ? "active" : ""} type="button" key={item} onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="menu-layout">
        <div className="menu-list">
          {filteredMenu.map((item) => (
            <article className="menu-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <strong>{currency(item.price)}</strong>
              </div>
              <button type="button" onClick={() => addItem(item)}>Add</button>
            </article>
          ))}
        </div>
        <aside className="order-panel" aria-label="Selected items">
          <h3><ShoppingBag size={20} /> Table order</h3>
          <ul>
            {order.length ? order.map((item) => (
              <li key={item.id}>
                <span>{item.quantity} x {item.name}</span>
                <strong>{currency(item.price * item.quantity)}</strong>
              </li>
            )) : <li className="empty">No items selected yet.</li>}
          </ul>
          <div className="order-total"><span>Total</span><strong>{currency(total)}</strong></div>
          <a className="button primary full" href="#booking">Send With Booking</a>
        </aside>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="gallery band">
      <div className="section-heading compact">
        <p className="eyebrow">Photos</p>
        <h2>Built for coffee stops, short meetings, and slow afternoons.</h2>
      </div>
      <div className="photo-grid">
        <img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80" alt="Coffee shop counter with cups" />
        <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80" alt="Cafe interior with tables and warm lighting" />
        <img src="https://images.unsplash.com/photo-1511081692775-05d0f180a065?auto=format&fit=crop&w=900&q=80" alt="Barista pouring coffee" />
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section className="visit" id="visit">
      <div className="visit-info">
        <p className="eyebrow">Visit us</p>
        <h2>A2, Karatina</h2>
        <p>G48J+8RP, A2, Karatina, Nyeri County</p>
        <div className="info-list">
          <div><span>Hours</span><strong>Open daily · closes 8 pm</strong></div>
          <div><span>Best time today</span><strong>6 pm is usually not too busy</strong></div>
          <div><span>Location</span><strong>Barichu Karatina Cooperative area</strong></div>
        </div>
        <a className="button secondary dark" href="https://www.google.com/maps/search/?api=1&query=G48J%2B8RP%2C+A2%2C+Karatina" target="_blank" rel="noreferrer">
          <MapPin size={19} /> Open Map
        </a>
      </div>
      <div className="map-card">
        <iframe
          title="Map to Barichu Coffee House"
          src="https://www.google.com/maps?q=G48J%2B8RP%2C%20A2%2C%20Karatina&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

function Reviews({ reviews }) {
  return (
    <section className="reviews band" id="reviews">
      <div className="section-heading compact">
        <p className="eyebrow">Guest notes</p>
        <h2>Rated 4.0 on Google</h2>
      </div>
      <div className="review-grid">
        {reviews.map((review) => (
          <figure key={`${review.author}-${review.quote}`}>
            <blockquote>"{review.quote}"</blockquote>
            <figcaption>{review.author}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Booking({ order }) {
  const [status, setStatus] = useState("");

  const defaultNotes = useMemo(() => {
    if (!order.length) return "";
    return `Order: ${order.map((item) => `${item.quantity} x ${item.name}`).join(", ")}`;
  }, [order]);

  const submitBooking = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("Sending booking...");

    try {
      const response = await createBooking({
        name: form.get("name"),
        phone: form.get("phone"),
        date: form.get("date"),
        time: form.get("time"),
        guests: Number(form.get("guests")),
        notes: form.get("notes"),
        items: order.map((item) => ({ name: item.name, quantity: item.quantity })),
      });
      setStatus(response.message);
      event.currentTarget.reset();
    } catch {
      setStatus("We could not send the booking. Please try again.");
    }
  };

  return (
    <section className="booking" id="booking">
      <div className="booking-copy">
        <p className="eyebrow">Reserve or enquire</p>
        <h2>Plan your visit to Barichu Coffee House.</h2>
        <p>Share your time, group size, and anything you would like ready when you arrive.</p>
      </div>
      <form className="booking-form" onSubmit={submitBooking}>
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
        <label>Date<input name="date" type="date" required /></label>
        <label>Time<input name="time" type="time" required /></label>
        <label>Guests<input name="guests" type="number" min="1" max="30" defaultValue="2" required /></label>
        <label className="wide">Notes<textarea name="notes" rows="4" defaultValue={defaultNotes} placeholder="Coffee order, meeting request, or special note" /></label>
        <button className="button primary full" type="submit"><Send size={18} /> Send Booking</button>
        <p className="form-status" role="status">{status}</p>
      </form>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("");

  const submitContact = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("Sending message...");

    try {
      const response = await sendContactMessage({
        name: form.get("name"),
        email: form.get("email"),
        message: form.get("message"),
      });
      setStatus(response.message);
      event.currentTarget.reset();
    } catch {
      setStatus("We could not send the message. Please try again.");
    }
  };

  return (
    <section className="contact band">
      <div>
        <p className="eyebrow">Contact</p>
        <h2>Need catering, group space, or coffee supply?</h2>
        <p>Send a quick note and the team can follow up from the cafe.</p>
      </div>
      <form className="contact-form" onSubmit={submitContact}>
        <label>Name<input name="name" required /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label className="wide">Message<textarea name="message" rows="4" required /></label>
        <button className="button primary full" type="submit"><Phone size={18} /> Send Message</button>
        <p className="form-status" role="status">{status}</p>
      </form>
    </section>
  );
}

export default function App() {
  const [menu, setMenu] = useState(fallbackMenu);
  const [reviews, setReviews] = useState(fallbackReviews);
  const [order, setOrder] = useState([]);

  useEffect(() => {
    getMenu().then(setMenu).catch(() => setMenu(fallbackMenu));
    getReviews().then(setReviews).catch(() => setReviews(fallbackReviews));
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <section className="intro band">
          <div className="section-grid">
            <div>
              <p className="eyebrow"><Coffee size={16} /> Coffee with a local root</p>
              <h2>From Barichu Farmers' Cooperative to the cup.</h2>
            </div>
            <p>
              Barichu Coffee House brings the cooperative's coffee culture into town: freshly brewed cups,
              simple cafe plates, friendly service, and a place to pause along the A2 in Karatina.
            </p>
          </div>
        </section>
        <MenuSection menu={menu} order={order} setOrder={setOrder} />
        <Gallery />
        <Visit />
        <Reviews reviews={reviews} />
        <Booking order={order} />
        <Contact />
      </main>
      <footer className="footer">
        <p>Barichu Coffee House · G48J+8RP, A2, Karatina</p>
        <a href="#home">Back to top</a>
      </footer>
    </>
  );
}
