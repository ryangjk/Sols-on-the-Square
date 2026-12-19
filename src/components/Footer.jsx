import restaurant from '../data/restaurant'

function Footer() {
  const {
    shortName,
    address,
    phone,
    displayPhone,
    instagram,
    mapsUrl,
  } = restaurant

  return (
    <footer className="bg-black text-white">
      <div className="site-container py-10">

        <div className="flex flex-col items-start gap-2">

          <h2 className="text-2xl font-bold mb-2">
            {shortName}
          </h2>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {address}
          </a>

          <a
            href={`tel:+1${phone}`}
            className="hover:underline"
          >
            {displayPhone}
          </a>

          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            @solsonthesquarewi
          </a>

        </div>

        <div className="border-t border-gray-700 mt-8 pt-6">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} {shortName}. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer