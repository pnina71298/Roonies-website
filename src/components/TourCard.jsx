import { createWhatsAppLink } from '../utils/whatsapp'

export default function TourCard({ tour }) {
  return (
    <article className={`tour-card ${!tour.registrationOpen ? 'is-closed' : ''}`}>
      <div className="tour-date"><span>{tour.date}</span><strong>{tour.time}</strong></div>
      <div className="tour-content">
        <div className="product-heading">
          <p className="product-category">{tour.location}</p>
          <span className={`status ${tour.registrationOpen ? 'available' : 'sold'}`}>
            {tour.registrationOpen ? 'הרשמה פתוחה' : 'ההרשמה נסגרה'}
          </span>
        </div>
        <h3>{tour.title}</h3>
        <p className="product-description">{tour.description}</p>
        <div className="tour-details">
          <span>{tour.availableSpots}</span>
          <strong>{tour.price}</strong>
        </div>
        {tour.registrationOpen ? (
          <a className="button button-order tour-button" href={createWhatsAppLink(tour, 'tour')} target="_blank" rel="noreferrer" aria-label={`הרשמה בוואטסאפ: ${tour.title}`}>
            להרשמה ב-WhatsApp
          </a>
        ) : <span className="sold-label">הסיור מלא או שההרשמה הסתיימה</span>}
      </div>
    </article>
  )
}
