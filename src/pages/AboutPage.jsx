import AboutCreator from '../components/AboutCreator'
import { siteContent, WHATSAPP_PHONE } from '../config/siteConfig'

export default function AboutPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}`

  return (
    <>
      <AboutCreator />
      <section className="contact-page section" aria-labelledby="contact-title">
        <p className="eyebrow">להישאר בקשר</p>
        <h1 id="contact-title">יצירת קשר</h1>
        <p>{siteContent.contactText}</p>
        <p className="contact-note">הזמנות של פריטים והרשמה לסיורי ליקוט מתבצעות דרך WhatsApp.</p>
        <div className="contact-actions">
          <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">שליחת הודעה ב-WhatsApp</a>
          <a className="button button-secondary" href={siteContent.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </section>
    </>
  )
}
