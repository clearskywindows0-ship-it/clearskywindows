// Banner at the top of every inner page.
export default function PageHeader({ eyebrow, title, intro }) {
  return (
    <section className="page-header">
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {intro && <p className="page-header__intro">{intro}</p>}
      </div>
    </section>
  )
}
