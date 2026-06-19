import TourCard from './TourCard'
import { tours } from '../data/tours'
import { siteContent } from '../config/siteConfig'

export default function ToursSection() {
  return (
    <section className="tours-section" aria-labelledby="tours-title">
      <div className="section tours-inner">
        <div className="section-heading">
          <p className="eyebrow">לצאת אל היער</p>
          <h2 id="tours-title">סיורי ליקוט פטריות</h2>
          <p>{siteContent.toursIntro}</p>
          <p className="tour-note">ההרשמה לסיורים מתבצעת דרך WhatsApp.</p>
        </div>
        <div className="tour-grid">
          {tours.map((tour) => <TourCard key={tour.id} tour={tour} />)}
        </div>
      </div>
    </section>
  )
}
