// ---------------------------------------------------------------------------
// Everything the store sells lives in this file.
// SAMPLE DATA: names, prices, badges and fitment are placeholders to replace.
// ---------------------------------------------------------------------------

export const bikes = [
  {
    id: 'gs-150',
    make: 'Suzuki',
    name: 'GS 150',
    image: 'gs150',
    cardCopy: 'Explore accessories designed for your GS 150.',
    intro:
      'A long flat seat, a torquey 150 and an upright riding position: the GS 150 already wants to go further. Add luggage, light and protection, and it is ready for the long way round.',
    facts: [['Engine', '150 cc'], ['Gearbox', '5-speed'], ['Fuel tank', '12 L']],
    // Hotspots on the bike photo, in % of the image. Each opens one category.
    points: [
      { category: 'handlebar-accessories', x: 71.5, y: 22 },
      { category: 'auxiliary-lights', x: 81, y: 45 },
      { category: 'motorcycle-protection', x: 65, y: 36 },
      { category: 'crash-protection', x: 68, y: 60 },
      { category: 'riding-comfort', x: 51, y: 36 },
      { category: 'saddlebags-tail-bags', x: 43, y: 50 },
      { category: 'touring-luggage', x: 34, y: 30 },
    ],
  },
  {
    id: 'ybr-125',
    make: 'Yamaha',
    name: 'YBR 125',
    image: 'ybr125',
    cardCopy: 'Discover touring upgrades for your YBR 125.',
    intro:
      'Light, frugal and easy to live with, the YBR 125 covers more ground than its size suggests. These parts carry the load, clear the wind and keep your phone charged on the way.',
    facts: [['Engine', '125 cc'], ['Gearbox', '5-speed'], ['Fuel tank', '13 L']],
    points: [
      { category: 'handlebar-accessories', x: 69, y: 21 },
      { category: 'auxiliary-lights', x: 79, y: 44 },
      { category: 'motorcycle-protection', x: 63, y: 35 },
      { category: 'crash-protection', x: 67, y: 60 },
      { category: 'riding-comfort', x: 49, y: 37 },
      { category: 'saddlebags-tail-bags', x: 41, y: 50 },
      { category: 'touring-luggage', x: 32.5, y: 30 },
    ],
  },
]

export const categories = [
  { id: 'touring-luggage', name: 'Touring luggage', image: 'top-case', copy: 'Hard cases that lock, carry a helmet and stay put on rough roads.' },
  { id: 'saddlebags-tail-bags', name: 'Saddlebags & tail bags', image: 'saddlebags', copy: 'Soft luggage that straps on for the trip and comes off when you are home.' },
  { id: 'crash-protection', name: 'Crash protection', image: 'crash-guard', copy: 'Bars and sliders that take the hit before your engine does.' },
  { id: 'mobile-phone-mounts', name: 'Mobile phone mounts', image: 'phone-clamp', copy: 'Keep the map in view and the phone where you left it.' },
  { id: 'auxiliary-lights', name: 'Auxiliary lights', image: 'round-lights', copy: 'Extra light for mountain bends, fog and late arrivals.' },
  { id: 'handlebar-accessories', name: 'Handlebar accessories', image: 'bar-end-mirrors', copy: 'Grips and mirrors for better control and a clearer view behind.' },
  { id: 'riding-comfort', name: 'Riding comfort', image: 'windshield', copy: 'Less wind, less heat, more hours in the saddle.' },
  { id: 'motorcycle-protection', name: 'Motorcycle protection', image: 'bike-cover', copy: 'Covers and pads that keep the paint and tank looking right.' },
  { id: 'touring-essentials', name: 'Touring essentials', image: 'tool-roll', copy: 'The small things you only miss when you are far from home.' },
]

const both = ['gs-150', 'ybr-125']

// price: PKR. was: earlier price, only for discounted items. rating: leave null until real reviews exist.
export const products = [
  { id: 'hard-shell-top-case', name: 'Hard-shell top case', category: 'touring-luggage', image: 'top-case', price: 14500, was: 16500, fits: both, isNew: false, bestSeller: true, copy: 'A lockable hard case for the rear rack, with a textured lid that shrugs off scuffs. Your helmet, rain gear and lunch travel dry behind you.' },
  { id: 'aluminium-top-box', name: 'Aluminium top box', category: 'touring-luggage', image: 'alu-box', price: 23900, was: null, fits: ['gs-150'], isNew: true, bestSeller: false, copy: 'Brushed aluminium with reinforced corners and a central latch. The box to pick when the road ends before the trip does.' },
  { id: 'throw-over-saddlebags', name: 'Throw-over saddlebags', category: 'saddlebags-tail-bags', image: 'saddlebags', price: 8900, was: 9900, fits: both, isNew: false, bestSeller: true, copy: 'A pair of tough textile bags that drape over the seat and strap down in minutes. No rack needed.' },
  { id: 'roll-top-tail-bag', name: 'Roll-top tail bag', category: 'saddlebags-tail-bags', image: 'tail-bag', price: 6800, was: null, fits: both, isNew: true, bestSeller: true, copy: 'Roll it, clip it, strap it across the seat. An orange pull tab makes the opening easy to find in the dark.' },
  { id: 'engine-crash-guard', name: 'Engine crash guard', category: 'crash-protection', image: 'crash-guard', price: 7400, was: null, fits: ['gs-150'], isNew: false, bestSeller: true, copy: 'Tubular steel bars in a black powder coat that wrap the engine on both sides. They also give auxiliary lights a solid place to mount.' },
  { id: 'frame-sliders', name: 'Frame sliders', category: 'crash-protection', image: 'sliders', price: 3600, was: null, fits: ['ybr-125'], isNew: true, bestSeller: false, copy: 'A compact pair of sliders that keep bodywork off the tarmac in a slow-speed drop.' },
  { id: 'aluminium-phone-clamp', name: 'Aluminium phone clamp', category: 'mobile-phone-mounts', image: 'phone-clamp', price: 2900, was: 3400, fits: both, isNew: false, bestSeller: true, copy: 'Four corner grips hold the phone at a readable angle, clear of the clocks.' },
  { id: 'all-weather-phone-pouch', name: 'All-weather phone pouch', category: 'mobile-phone-mounts', image: 'phone-pouch', price: 2200, was: null, fits: both, isNew: true, bestSeller: false, copy: 'A zipped pouch with a clear window, so the map stays visible when the weather turns.' },
  { id: 'round-led-auxiliary-lights', name: 'Round LED auxiliary lights', category: 'auxiliary-lights', image: 'round-lights', price: 7900, was: null, fits: both, isNew: false, bestSeller: true, copy: 'A pair of round lamps in finned housings. Mount them low on the crash guard to fill in the dark edges of the road.' },
  { id: 'led-light-bar', name: 'LED light bar', category: 'auxiliary-lights', image: 'light-bar', price: 5200, was: null, fits: ['gs-150'], isNew: true, bestSeller: false, copy: 'One slim bar on an adjustable bracket. A tidy way to add light under the headlamp.' },
  { id: 'bar-end-mirrors', name: 'Bar-end mirrors', category: 'handlebar-accessories', image: 'bar-end-mirrors', price: 4300, was: null, fits: both, isNew: true, bestSeller: false, copy: 'Round mirrors that sit at the ends of the bar, so you see the road behind and not your elbows.' },
  { id: 'textured-touring-grips', name: 'Textured touring grips', category: 'handlebar-accessories', image: 'grips', price: 2400, was: 2900, fits: both, isNew: false, bestSeller: false, copy: 'Patterned rubber with weighted ends. Easier to hold for hours, wet or dry.' },
  { id: 'air-mesh-seat-pad', name: 'Air-mesh seat pad', category: 'riding-comfort', image: 'seat-pad', price: 3200, was: null, fits: both, isNew: false, bestSeller: true, copy: 'An open mesh layer that lifts you off the hot seat and lets air through. Elastic straps hold it down.' },
  { id: 'smoked-windshield', name: 'Smoked windshield', category: 'riding-comfort', image: 'windshield', price: 6900, was: null, fits: ['ybr-125'], isNew: true, bestSeller: true, copy: 'A small smoked screen with its own mounting hardware. It takes the wind off your chest on open stretches.' },
  { id: 'all-weather-bike-cover', name: 'All-weather bike cover', category: 'motorcycle-protection', image: 'bike-cover', price: 3900, was: null, fits: both, isNew: false, bestSeller: false, copy: 'A full cover for hotel car parks, rooftops and monsoon weeks.' },
  { id: 'tank-knee-pads', name: 'Tank knee pads', category: 'motorcycle-protection', image: 'tank-pads', price: 1800, was: null, fits: ['ybr-125'], isNew: false, bestSeller: false, copy: 'Textured rubber pads that protect the paint and give your knees something to hold.' },
  { id: 'dual-usb-charger', name: 'Dual USB charger', category: 'touring-essentials', image: 'usb-charger', price: 2600, was: null, fits: both, isNew: true, bestSeller: false, copy: 'Two capped USB ports on a handlebar clamp. Phone and intercom arrive charged.' },
  { id: 'canvas-tool-roll', name: 'Canvas tool roll', category: 'touring-essentials', image: 'tool-roll', price: 4800, was: 5500, fits: both, isNew: false, bestSeller: false, copy: 'Spanners, hex keys and a screwdriver in a canvas roll that packs flat under a strap.' },
].map((p) => ({ rating: null, ...p }))

export const productById = (id) => products.find((p) => p.id === id)
export const categoryById = (id) => categories.find((c) => c.id === id)
export const bikeById = (id) => bikes.find((b) => b.id === id)
export const fitsLabel = (p) => (p.fits.length === bikes.length ? 'Fits both bikes' : `Fits ${p.fits.map((f) => bikeById(f).name).join(', ')}`)
