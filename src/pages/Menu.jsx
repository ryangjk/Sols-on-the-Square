import { foodMenu, drinkMenu, menuNotes } from '../data/menu'

// ==================================================
// CATEGORY NAVIGATION
// ==================================================

function MenuNav() {
  return (
    <nav
      aria-label="Menu categories"
      className="sticky top-20 z-40 bg-white border-b border-gray-300"
    >
      <div className="site-container">
        <div className="flex md:justify-center gap-8 py-4 overflow-x-auto whitespace-nowrap">

          {foodMenu.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="font-medium hover:underline"
            >
              {category.title}
            </a>
          ))}

          <a
            href="#drinks"
            className="font-medium hover:underline"
          >
            Drinks
          </a>

        </div>
      </div>
    </nav>
  )
}


// ==================================================
// INDIVIDUAL FOOD ITEM
// ==================================================

function FoodItem({ item }) {
  return (
    <div className="flex justify-between items-start gap-4">

      <div className="leading-relaxed">
        <span className="font-bold">
          {item.id}. {item.name}
        </span>

        {' '}

        <span lang="ko">
          {item.koreanName}
        </span>

        {' '}

        <span>
          {item.description}
        </span>

        {item.advisory && (
          <sup className="ml-1">**</sup>
        )}
      </div>

      <span className="font-semibold whitespace-nowrap shrink-0">
        {item.price}
      </span>

    </div>
  )
}


// ==================================================
// FOOD CATEGORY
// ==================================================

function FoodCategory({ category }) {
  return (
    <section
      id={category.id}
      className="mb-20 scroll-mt-20"
    >

      {/* Category Heading */}
      <h2 className="text-center text-2xl font-bold uppercase tracking-wider border-b-4 border-black pb-2 mb-6">
        {category.title}
      </h2>

      {/* Category Notes */}
      {category.notes && (
        <div className="mb-6 space-y-1 text-sm">
          {category.notes.map((note) => (
            <p key={note}>* {note}</p>
          ))}
        </div>
      )}

      {/* Food Items */}
      <div className="space-y-4">
        {category.items.map((item) => (
          <FoodItem key={item.id} item={item} />
        ))}
      </div>

      {/* Additional Charges */}
      {category.extras && (
        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm">
          {category.extras.map((extra) => (
            <span key={extra.name}>
              * {extra.name} ${extra.price}
            </span>
          ))}
        </div>
      )}

    </section>
  )
}


// ==================================================
// FOOD MENU NOTES
// ==================================================

function FoodNotes() {
  return (
    <div className="text-sm space-y-2 mb-20">

      {menuNotes.food.map((note) => (
        <p key={note.id}>
          * {note.text}
        </p>
      ))}

      <p className="mt-6 text-xs">
        ** {menuNotes.foodAdvisory}
      </p>

    </div>
  )
}


// ==================================================
// INDIVIDUAL DRINK ITEM
// ==================================================

function DrinkItem({ item }) {
  return (
    <div className="flex justify-between items-start gap-4">

      <div>

        {/* Drink Name */}
        <div>
          <span>{item.name}</span>

          {item.type && (
            <span> | {item.type}</span>
          )}

          {item.abv && (
            <span> | {item.abv} ABV</span>
          )}
        </div>

        {/* Description */}
        {item.description && (
          <p className="text-sm italic mt-1 leading-relaxed">
            {item.description}
            {item.size && ` (${item.size})`}
          </p>
        )}

        {/* Flavors and Options */}
        {item.options && (
          <p className="text-sm font-semibold italic mt-1">
            {item.options}
          </p>
        )}

      </div>

      {/* Price */}
      <span className="whitespace-nowrap shrink-0">
        {item.price}
      </span>

    </div>
  )
}


// ==================================================
// DRINK CATEGORY
// ==================================================

function DrinkCategory({ category }) {
  return (
    <div className="mb-10">

      <h3 className="text-lg font-bold mb-4">
        {category.title}
      </h3>

      <div className="space-y-4">
        {category.items.map((item) => (
          <DrinkItem key={item.id} item={item} />
        ))}
      </div>

      {category.notes && (
        <div className="mt-3 text-sm italic">
          {category.notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      )}

    </div>
  )
}


// ==================================================
// DRINK MENU
// ==================================================

function Drinks() {
  return (
    <section id="drinks" className="scroll-mt-20">

      <h2 className="text-center text-2xl font-bold uppercase tracking-wider border-b-4 border-black pb-2 mb-10">
        Drink Menu
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">

        {/* Non-Alcoholic Drinks */}
        <div>
          {drinkMenu.slice(0, 3).map((category) => (
            <DrinkCategory
              key={category.id}
              category={category}
            />
          ))}
        </div>

        {/* Alcoholic Drinks */}
        <div>
          {drinkMenu.slice(3).map((category) => (
            <DrinkCategory
              key={category.id}
              category={category}
            />
          ))}

          {/* Alcohol Disclaimer */}
          <div className="border-t border-black pt-4">
            <p className="text-sm font-bold">
              {menuNotes.alcohol.title}
            </p>

            <p className="text-xs italic mt-2">
              {menuNotes.alcohol.text}
            </p>
          </div>
        </div>

      </div>

    </section>
  )
}


// ==================================================
// MAIN MENU PAGE
// ==================================================

function Menu() {
  return (
    <main className="flex-1">

      <MenuNav />

      <div className="site-container py-16">

        <div className="max-w-4xl mx-auto">

          <h1 className="text-center text-4xl font-bold mb-16">
            Our Menu
          </h1>

          {/* Food Menu */}
          {foodMenu.map((category) => (
            <FoodCategory
              key={category.id}
              category={category}
            />
          ))}

          <FoodNotes />

          {/* Drink Menu */}
          <Drinks />

        </div>

      </div>

    </main>
  )
}

export default Menu