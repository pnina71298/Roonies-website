import { Link } from 'react-router-dom'
import { siteContent } from '../config/siteConfig'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <p className="eyebrow">יצירה בעבודת יד</p>
      <h1 id="hero-title">{siteContent.heroTitle}</h1>
      <p className="hero-text">{siteContent.heroSubtitle}</p>
      <p className="hero-description">{siteContent.heroDescription}</p>
      <div className="hero-actions" aria-label="מעבר לתחומי היצירה">
        <Link className="button button-primary" to="/jewelry">תכשיטים</Link>
        <Link className="button button-secondary" to="/art">פריטי אומנות</Link>
        <Link className="button button-secondary" to="/tours">סיורי ליקוט</Link>
      </div>
      <p className="order-note">להזמנות, שאלות והרשמה לסיורים, פונים אליי ישירות ב-WhatsApp</p>
    </section>
  )
}
