import { useEffect, useMemo, useState } from 'react'
import './App.css'

const menuItems = [
  {
    id: 1,
    category: 'Espresso',
    name: 'Velvet Espresso',
    description: 'Single-origin beans with caramelized sweetness and a velvet finish.',
    price: '$6',
    badge: 'Popular',
  },
  {
    id: 2,
    category: 'Latte',
    name: 'Golden Honey Latte',
    description: 'House latte with floral honey, toasted milk, and a gold dusting.',
    price: '$7',
    badge: 'Signature',
  },
  {
    id: 3,
    category: 'Cold Coffee',
    name: 'Midnight Iced Brew',
    description: 'Slow-steeped cold brew topped with a touch of orange blossom.',
    price: '$8',
  },
  {
    id: 4,
    category: 'Breakfast',
    name: 'Buttered Brioche Toast',
    description: 'Warm brioche served with whipped ricotta and seasonal fruit.',
    price: '$10',
  },
  {
    id: 5,
    category: 'Desserts',
    name: 'Hazelnut Opera Slice',
    description: 'Layered cake with espresso cream and roasted hazelnuts.',
    price: '$9',
    badge: 'Chef’s Pick',
  },
  {
    id: 6,
    category: 'Seasonal Specials',
    name: 'Maple Spice Ritual',
    description: 'Espresso, maple, cinnamon, and a whisper of cardamom.',
    price: '$8',
    badge: 'New',
  },
]

const services = [
  'Dine-In Ambience',
  'Takeaway Rituals',
  'Online Ordering',
  'Private Events',
]

const testimonials = [
  {
    quote:
      'Every detail feels curated, from the service to the scent of the roast. It is the kind of place that makes you pause.',
    author: 'Ava L.',
  },
  {
    quote:
      'The craftsmanship is extraordinary. We booked a private tasting and every guest left smiling.',
    author: 'Marcus & Nina',
  },
]

const faqs = [
  {
    question: 'Do you offer private bookings for events?',
    answer: 'Yes. We host intimate brunches, business meetings, and evening tastings with tailored menus.',
  },
  {
    question: 'Is there a vegetarian menu?',
    answer: 'Absolutely. Our breakfast and dessert offerings include several vegetarian selections.',
  },
  {
    question: 'Can I reserve a table online?',
    answer: 'Yes. Our reservation form makes it easy to select your preferred date, time, and guest count.',
  },
]

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [openFaq, setOpenFaq] = useState(0)
  const [theme, setTheme] = useState('light')
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('damselette-theme')
    const initialTheme =
      savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    setTheme(initialTheme)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('damselette-theme', theme)
  }, [theme])

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 640)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const filteredMenu = useMemo(() => {
    if (activeCategory === 'All') {
      return menuItems
    }

    return menuItems.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 3500)
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Damselette home">
          <span className="brand-mark">D</span>
          <span>
            <strong>Damselette</strong>
            <small>Luxury Coffee House</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="topbar-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
            aria-label="Toggle color theme"
          >
            {theme === 'light' ? '☾' : '☼'}
          </button>
          <a className="pill-button" href="#reservation">
            Reserve
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">Crafted roast • intimate lounge • signature service</p>
            <h1>Where every pour feels like a private ritual.</h1>
            <p className="hero-copy">
              Discover an elevated café experience with seasonal blends, velvet pastries, and a space designed for lingering.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#menu">
                Explore the Menu
              </a>
              <a className="secondary-button" href="#reservation">
                Book a Table
              </a>
            </div>
            <div className="hero-metrics">
              <div>
                <strong>4.9/5</strong>
                <span>Guest rating</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Online reservations</span>
              </div>
              <div>
                <strong>12+</strong>
                <span>Signature roasts</span>
              </div>
            </div>
          </div>
        </section>

        <section className="feature-strip" aria-label="Highlights">
          <article>
            <h2>Single-origin beans</h2>
            <p>Meticulously sourced, expertly roasted, and poured with precision.</p>
          </article>
          <article>
            <h2>Warm hospitality</h2>
            <p>Thoughtful service, attentive details, and a calm atmosphere.</p>
          </article>
          <article>
            <h2>Evening tastings</h2>
            <p>Curated experiences for coffee lovers and curious newcomers alike.</p>
          </article>
        </section>

        <section className="section" id="about">
          <div className="section-heading">
            <p className="eyebrow">About Damselette</p>
            <h2>A contemporary café rooted in tradition and crafted comfort.</h2>
          </div>
          <div className="about-grid">
            <div className="card large-card">
              <p>
                Damselette began as a small neighborhood roastery and grew into a destination for connoisseurs seeking calm, flavor, and excellence.
              </p>
              <p>
                We blend classic European café elegance with modern culinary craft to offer an immersive experience from first sip to final bite.
              </p>
            </div>
            <div className="card subtle-card">
              <h3>Our promise</h3>
              <ul>
                <li>Seasonal menus inspired by local producers</li>
                <li>Quiet corners for work, meetings, and reflection</li>
                <li>Accessible luxury without excess</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="menu">
          <div className="section-heading between">
            <div>
              <p className="eyebrow">Signature menu</p>
              <h2>Elegant classics and seasonal favorites.</h2>
            </div>
            <div className="filter-row" role="tablist" aria-label="Menu categories">
              {['All', 'Espresso', 'Latte', 'Cold Coffee', 'Breakfast', 'Desserts', 'Seasonal Specials'].map((category) => (
                <button
                  key={category}
                  className={category === activeCategory ? 'filter-chip active' : 'filter-chip'}
                  onClick={() => setActiveCategory(category)}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="menu-grid">
            {filteredMenu.map((item) => (
              <article className="menu-card" key={item.id}>
                <div className="menu-card-top">
                  <span className="menu-category">{item.category}</span>
                  {item.badge ? <span className="menu-badge">{item.badge}</span> : null}
                </div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="menu-card-bottom">
                  <strong>{item.price}</strong>
                  <a href="#reservation">Order now</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section gallery-section" id="gallery">
          <div className="section-heading">
            <p className="eyebrow">Gallery</p>
            <h2>Moments of light, texture, and timeless style.</h2>
          </div>
          <div className="gallery-grid">
            {[1, 2, 3, 4, 5, 6].map((index) => (
              <img
                key={index}
                src={`https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80`}
                alt={`Luxury café interior ${index}`}
                loading="lazy"
              />
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">Services</p>
            <h2>Tailored experiences for slow mornings and meaningful evenings.</h2>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service}>
                <h3>{service}</h3>
                <p>Thoughtfully designed to suit your preferred pace and occasion.</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section reservation-section" id="reservation">
          <div className="reservation-card">
            <div>
              <p className="eyebrow">Reservations</p>
              <h2>Reserve your table for a quiet indulgence.</h2>
              <p>Whether it is a morning meeting or a sunset supper, our lounge is ready to welcome you.</p>
            </div>
            <form onSubmit={handleSubmit} className="reservation-form">
              <input type="text" placeholder="Your name" aria-label="Your name" required />
              <input type="email" placeholder="Email address" aria-label="Email address" required />
              <input type="date" aria-label="Reservation date" required />
              <select aria-label="Guests" defaultValue="">
                <option value="" disabled>
                  Guests
                </option>
                <option>2 Guests</option>
                <option>4 Guests</option>
                <option>6 Guests</option>
              </select>
              <textarea placeholder="Special requests" aria-label="Special requests" rows="3" />
              <button type="submit" className="primary-button">
                Request a Table
              </button>
              {submitted ? <p className="success-note">Your request has been received. We will confirm shortly.</p> : null}
            </form>
          </div>
        </section>

        <section className="section testimonials-section">
          <div className="section-heading">
            <p className="eyebrow">Guests say</p>
            <h2>Luxury, warmth, and consistency in every visit.</h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article className="card" key={item.author}>
                <p>“{item.quote}”</p>
                <strong>{item.author}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="section faq-section">
          <div className="section-heading">
            <p className="eyebrow">Frequently asked</p>
            <h2>Everything you need to know before you arrive.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((item, index) => (
              <article className="faq-item" key={item.question}>
                <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                  <span>{item.question}</span>
                  <span>{openFaq === index ? '−' : '+'}</span>
                </button>
                {openFaq === index ? <p>{item.answer}</p> : null}
              </article>
            ))}
          </div>
        </section>

        <section className="section newsletter-section" id="contact">
          <div className="newsletter-card">
            <div>
              <p className="eyebrow">Stay connected</p>
              <h2>Receive the latest seasonal launches and private invites.</h2>
            </div>
            <form className="newsletter-form">
              <input type="email" placeholder="Your email" aria-label="Email for newsletter" required />
              <button type="submit" className="secondary-button">Join the list</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <strong>Damselette</strong>
          <p>Luxury coffee house • 18 Mercer Lane • Open daily from 7am</p>
        </div>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#reservation">Reservations</a>
        </div>
      </footer>

      <a className={showScrollTop ? 'scroll-top visible' : 'scroll-top'} href="#home" aria-label="Back to top">
        ↑
      </a>
      <a className="whatsapp-float" href="https://wa.me/1234567890" target="_blank" rel="noreferrer" aria-label="WhatsApp">
        ☕
      </a>
    </div>
  )
}

export default App
