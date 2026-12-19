import restaurant from '../data/restaurant'

function Hiring() {
  const { hiring } = restaurant

  if (!hiring.isHiring || hiring.positions.length === 0) {
    return null
  }

  return (
    <section id="careers" className="site-container py-12">

      <h2 className="text-3xl font-bold mb-4">
        Hiring
      </h2>

      <p className="mb-4">
        We're currently hiring. Give us a call or visit us to inquire about open positions. 
      </p>

      <ul className="list-disc pl-5 space-y-2">
        {hiring.positions.map((position) => (
          <li key={position.title}>
            <span className="font-semibold">
              {position.title}
            </span>

            {position.description && (
              <span> — {position.description}</span>
            )}
          </li>
        ))}
      </ul>

    </section>
  )
}

export default Hiring