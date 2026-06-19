import { siteContent } from '../config/siteConfig'

export default function AboutCreator() {
  return (
    <section className="about section" aria-labelledby="about-title">
      <div className="about-decoration" aria-hidden="true">✦</div>
      <div>
        <p className="eyebrow">מאחורי היצירה</p>
        <h2 id="about-title">{siteContent.aboutTitle}</h2>
        <p>{siteContent.aboutText}</p>
      </div>
    </section>
  )
}
