import { Link } from 'react-router-dom'

export default function CategoryLinkCard({ title, text, to, symbol }) {
  return (
    <Link className="category-link-card" to={to}>
      <span className="category-symbol" aria-hidden="true">{symbol}</span>
      <h2>{title}</h2>
      <p>{text}</p>
      <span className="category-link-text">לגלות עוד ←</span>
    </Link>
  )
}
