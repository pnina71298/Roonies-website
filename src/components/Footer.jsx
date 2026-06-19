import { Link } from 'react-router-dom'
import { siteContent, WHATSAPP_PHONE } from '../config/siteConfig'

export default function Footer() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}`

  return (
    <footer className="site-footer">
      <p className="footer-brand">{siteContent.brandName}</p>
      <p>{siteContent.contactText}</p>
      <div className="footer-links">
        <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
        <a href={siteContent.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
        <Link to="/contact">על היוצרת</Link>
      </div>
    </footer>
  )
}
