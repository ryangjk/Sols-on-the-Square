import restaurant from '../data/restaurant'
import Hours from './Hours'

function Location() {
  const { address, phone, displayPhone, instagram, mapsUrl, parking } = restaurant

  return (
    <section id="visit" className="site-container py-16">

      <h2 className="text-3xl font-bold mb-8">
        Visit Us
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Restaurant Information */}
        <div className="space-y-8">

          {/* Address */}
          <div>
            <h3 className="text-xl font-semibold mb-2">
              Location
            </h3>

            <p>{address}</p>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Get Directions
            </a>
          </div>

          {/* Contact */}
            <div>
            <h3 className="text-xl font-semibold mb-2">
                Contact
            </h3>

            <p>Call us for reservations and pickup orders.</p>

            <a
                href={`tel:+1${phone}`}
                className="block underline mt-2"
            >
                {displayPhone}
            </a>

            <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="block underline mt-2"
            >
                @solsonthesquarewi
            </a>
            </div>
        <Hours />
          {/* Parking */}
          <div>
            <h3 className="text-xl font-semibold mb-2">
              Parking
            </h3>

            <p className="mb-4">
              {parking.street}
            </p>

            <p className="font-semibold">
              {parking.garage.name}
            </p>

            <p>{parking.garage.address}</p>

            <a
              href={parking.garage.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block underline"
            >
              Garage Directions
            </a>

            <a
              href={parking.garage.website}
              target="_blank"
              rel="noopener noreferrer"
              className="block underline"
            >
              Parking Rates & Availability
            </a>
          </div>

        </div>

        {/* Interactive Google Map */}
        <div>
          <iframe
            title={`${restaurant.name} Location`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(`${restaurant.name}, ${address}`)}&output=embed`}
            className="w-full h-[400px] border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </div>
    </section>
  )
}

export default Location