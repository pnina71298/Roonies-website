import ProductCard from './ProductCard'
import { products } from '../data/products'
import { siteContent } from '../config/siteConfig'

export default function ProductGrid() {
  return (
    <section className="products-section section" aria-labelledby="jewelry-title">
      <div className="section-heading">
        <p className="eyebrow">הקולקציה</p>
        <h2 id="jewelry-title">תכשיטים</h2>
        <p>{siteContent.jewelryIntro}</p>
      </div>
      <div className="product-grid">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  )
}
