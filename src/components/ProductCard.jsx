import { createWhatsAppLink } from '../utils/whatsapp'

function ProductImage({ product }) {
  return (
    <div className="product-image-wrap">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
        onError={(event) => { event.currentTarget.style.display = 'none' }}
      />
      <div className="image-fallback" aria-hidden="true"><span>✦</span><small>תמונה בקרוב</small></div>
    </div>
  )
}

export default function ProductCard({ product }) {
  return (
    <article className={`product-card ${!product.available ? 'is-sold' : ''}`}>
      <ProductImage product={product} />
      <div className="product-content">
        <div className="product-heading">
          <p className="product-category">{product.category}</p>
          <span className={`status ${product.available ? 'available' : 'sold'}`}>
            {product.available ? 'זמין' : 'נמכר'}
          </span>
        </div>
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <strong className="price">{product.price}</strong>
          {product.available ? (
            <a
              className="button button-order"
              href={createWhatsAppLink(product)}
              target="_blank"
              rel="noreferrer"
              aria-label={`הזמנה בוואטסאפ: ${product.name}`}
            >
              להזמנה ב-WhatsApp
            </a>
          ) : (
            <span className="sold-label">הפריט כבר נמכר</span>
          )}
        </div>
      </div>
    </article>
  )
}
