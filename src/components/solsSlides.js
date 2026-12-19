const delay = 6000 // Time between slides in milliseconds (1000 = 1 second)

// The image, English name, Korean name and description stay together.
const dishes = [
  {
    image: 'bbb', title: 'Dolsot Bibimbap', korean: '돌솥비빔밥',
    alt: 'A fried egg, seaweed and gochujang over vegetables and rice in a stone bowl.',
    text: 'Six vegetables, egg and your choice of topping over rice in a sizzling stone bowl. Let the rice crisp along the bottom before mixing it all together.',
  },
  {
    image: 'galbigui', title: 'Galbi Gui', korean: '갈비구이',
    alt: 'Grilled short ribs topped with green onions and sesame seeds.',
    text: 'Beef short ribs soaked in a sweet marinade, then grilled Korean style.',
  },
  {
    image: 'chicken', title: 'Chicken Wings', korean: '치킨윙',
    alt: 'Glazed Korean fried chicken wings sprinkled with sesame seeds.',
    text: 'Eight extra-crispy Korean fried chicken wings. Enjoy them plain or coated in our sweet soy garlic sauce.',
  },
  {
    image: 'budeajjigae', title: 'Budae Jjigae', korean: '부대찌개',
    alt: 'Spicy red stew with sausage and tofu alongside rice and greens.',
    text: 'A spicy Korean army stew with Spam, sausage, bacon, tofu, vegetables and ramen.',
  },
  {
    image: 'bulgogi', title: 'Bulgogi', korean: '불고기',
    alt: 'Thinly sliced beef tossed with onions, carrots and scallions.',
    text: 'Thin slices of beef in a sweet marinade. Try a bite with rice and a little banchan on the side.',
  },
  {
    image: 'galbitang', title: 'Galbitang', korean: '갈비탕',
    alt: 'Short ribs, glass noodles and scallions in a clear broth.',
    text: 'Tender beef short ribs in a clear, savory broth. Choose the classic soup or have it with ginseng.',
  },
]

const drinks = [
  {
    image: 'soju', title: 'Soju', korean: '소주',
    alt: 'Three green bottles of flavored soju with small glasses.',
    text: 'A Korean distilled spirit with a clean finish. Enjoy a classic soju with your meal or try peach, grape or grapefruit.',
  },
  {
    image: 'makgeoli', title: 'Makgeolli', korean: '막걸리',
    alt: 'Cloudy white rice wine pouring from a brass kettle into a shallow bowl.',
    text: 'A cloudy, unfiltered Korean rice wine with a creamy texture and a gentle sweetness. Try it with a crispy scallion pancake.',
  },
  {
    image: 'bok', title: 'Bokbunja', korean: '복분자주',
    alt: 'A bottle and a small glass of deep red Korean raspberry wine.',
    text: 'A sweet Korean wine made from black raspberries, with rich berry flavor and a smooth finish.',
  },
]

const slides = [
  ...dishes.map(item => ({ ...item, label: 'From the kitchen' })),
  ...drinks.map(item => ({ ...item, label: 'Korean drinks' })),
  { title: 'Cash discount, pickup orders and nut allergies' },
]

const info = `
  <div>
    <div class="ss-label">Cash payment</div>
    <h2>10% off</h2>
    <p>Enjoy 10% off your bill when you pay in cash.</p>
  </div>

  <div>
    <div class="ss-label">Pickup orders</div>
    <h2>10% off</h2>
    <p>
      Receive 10% off pickup orders placed directly by phone.
      <br>
      <a href="tel:+16082510116">(608) 251-0116</a>
    </p>
  </div>

  <div>
    <div class="ss-label">Our ingredients</div>
    <h2>Nut allergies</h2>
    <p>
      We prepare our dishes without peanuts or tree nuts.
      Please inform your server of any food allergies before ordering.
    </p>
  </div>
`

export function mountCarousel(root, photos) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let index = 0
  let timer
  let keyboardFocus = false

  root.innerHTML = `
    <div class="ss-shell">
      <div class="ss-stage"></div>
      <button type="button" class="ss-prev" aria-label="Previous slide">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>
      </button>
      <button type="button" class="ss-next" aria-label="Next slide">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
      </button>
      <div class="ss-controls">
        <span class="ss-count" aria-hidden="true"></span>
        <div class="ss-track"></div>
      </div>
    </div>`

  const stage = root.querySelector('.ss-stage')
  const track = root.querySelector('.ss-track')
  const count = root.querySelector('.ss-count')

  // Build complete panels once. Navigation only changes which one is visible.
  const panels = slides.map((slide, i) => {
    const panel = document.createElement('div')
    panel.className = slide.image ? 'ss-panel' : 'ss-info'
    panel.setAttribute('role', 'group')
    panel.setAttribute('aria-roledescription', 'slide')
    panel.setAttribute('aria-label', `${i + 1} of ${slides.length}`)
    if (slide.image) {
      panel.innerHTML = `
        <div class="ss-photo"><img draggable="false"></div>
        <div class="ss-copy">
          <div class="ss-label"></div>
          <h2></h2>
          <span lang="ko"></span>
          <p></p>
        </div>`
      const img = panel.querySelector('img')
      img.src = photos['../assets/table/' + slide.image + '.webp']
      img.alt = slide.alt
      img.className = 'ss-' + slide.image
      panel.querySelector('.ss-label').textContent = slide.label
      panel.querySelector('h2').textContent = slide.title
      panel.querySelector('span').textContent = slide.korean
      panel.querySelector('p').textContent = slide.text
    } else {
      panel.innerHTML = info
    }
    stage.append(panel)

    const dot = document.createElement('button')
    dot.type = 'button'
    dot.setAttribute('aria-label', 'Show ' + slide.title)
    dot.onclick = () => show(i)
    track.append(dot)
    return { panel, dot }
  })

  function schedule() {
    clearTimeout(timer)
    const automatic = !motion.matches && !document.hidden && !keyboardFocus
    stage.setAttribute('aria-live', automatic ? 'off' : 'polite')
    if (automatic) timer = setTimeout(() => show(index + 1), delay)
  }

  function show(i) {
    index = (i + panels.length) % panels.length
    panels.forEach(({ panel, dot }, n) => {
      panel.setAttribute('aria-hidden', String(n !== index))
      dot.setAttribute('aria-current', String(n === index))
    })
    count.textContent = String(index + 1).padStart(2, '0') + ' / ' + slides.length
    schedule()
  }

  root.querySelector('.ss-prev').onclick = () => show(index - 1)
  root.querySelector('.ss-next').onclick = () => show(index + 1)
  function keys(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    keyboardFocus = true
    show(index + (event.key === 'ArrowRight' ? 1 : -1))
  }
  function focusIn(event) {
    keyboardFocus = window.CSS.supports('selector(:focus-visible)') && event.target.matches(':focus-visible')
    schedule()
  }
  function focusOut(event) {
    if (!root.contains(event.relatedTarget)) {
      keyboardFocus = false
      schedule()
    }
  }
  root.addEventListener('keydown', keys)
  root.addEventListener('focusin', focusIn)
  root.addEventListener('focusout', focusOut)
  motion.addEventListener('change', schedule)
  document.addEventListener('visibilitychange', schedule)
  show(0)

  return () => {
    clearTimeout(timer)
    root.removeEventListener('keydown', keys)
    root.removeEventListener('focusin', focusIn)
    root.removeEventListener('focusout', focusOut)
    motion.removeEventListener('change', schedule)
    document.removeEventListener('visibilitychange', schedule)
    root.textContent = ''
  }
}
