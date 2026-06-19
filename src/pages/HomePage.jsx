import Hero from '../components/Hero'
import CategoryLinkCard from '../components/CategoryLinkCard'

const categories = [
  { title: 'תכשיטים', text: 'תכשיטים עדינים בעבודת יד, בהשראת חומרים טבעיים וצבעי העונה.', to: '/jewelry', symbol: '✦' },
  { title: 'פריטי אומנות', text: 'חפצים קטנים לבית וללב — עם מרקם, צבע וסיפור משלהם.', to: '/art', symbol: '◒' },
  { title: 'סיורי ליקוט', text: 'מפגשים ביער סביב פטריות, עונות השנה והסקרנות שבטבע.', to: '/tours', symbol: '♧' },
]

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="category-intro section" aria-labelledby="categories-title">
        <div className="section-heading">
          <p className="eyebrow">שלושה עולמות</p>
          <h2 id="categories-title">יצירה, חומר וטבע</h2>
          <p>אפשר לבחור את הדרך שמתאימה לך ולגלות את כל הפריטים והמפגשים בקצב נעים.</p>
        </div>
        <div className="category-grid">
          {categories.map((category) => <CategoryLinkCard key={category.to} {...category} />)}
        </div>
      </section>
    </>
  )
}
