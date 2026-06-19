import ProductCard from './ProductCard'
import { artItems } from '../data/artItems'
import { siteContent } from '../config/siteConfig'

export default function ArtItemsSection() {
  return (
    <section className="art-section section" aria-labelledby="art-title">
      <div className="section-heading">
        <p className="eyebrow">חפצים עם סיפור</p>
        <h2 id="art-title">פריטי אומנות</h2>
        <p>{siteContent.artIntro}</p>
      </div>
      <div className="product-grid art-grid">
        {artItems.map((item) => <ProductCard key={item.id} product={item} />)}
      </div>
    </section>
  )
}
