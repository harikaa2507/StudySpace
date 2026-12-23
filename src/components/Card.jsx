function Card({ title, color, children }) {
  return (
    <section className={`card ${color}`}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export default Card