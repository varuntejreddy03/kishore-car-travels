export const site = {
  name: "Kishore Car Travels",
  shortName: "Kishore Car Travels",
  phones: ["+91 94900 91480", "+91 96189 83480"],
  primaryPhone: "+91 94900 91480",
  whatsapp: "919618983480",
  email: "kishorecartravels123@gmail.com",
  address:
    "H.No. 10-1-92/1, Vivekananda School Line, Mamillagudem, Khammam, Telangana 507001",
  mapQuery: "Mamillagudem, Khammam, Telangana 507001",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Mamillagudem+Khammam+Telangana+507001",
  hours: "Available 24/7",
  instagram: "https://www.instagram.com/banothkishore_",
  facebook: "https://www.facebook.com/kishor.banoth.77",
} as const;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/fleet", label: "Fleet" },
  { to: "/routes", label: "Routes" },
  { to: "/packages", label: "Packages" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

// TODO: verify with client — stats are placeholders.
export const stats = [
  { value: 5000, suffix: "+", label: "Happy Customers" },
  { value: 12000, suffix: "+", label: "Trips Completed" },
  { value: 8, suffix: "+", label: "Years of Service" },
  { value: 50, suffix: "+", label: "Cities Covered" },
];

// TODO: verify with client — testimonials are placeholders.
export const testimonials = [
  {
    name: "Ramesh Kumar",
    trip: "Khammam to Hyderabad Airport",
    text: "The driver reached on time, the car was clean and cool, and the fare was exactly what was quoted on the phone. No last-minute surprises at all.",
    rating: 5,
  },
  {
    name: "Srinivas Rao",
    trip: "Bhadrachalam temple trip",
    text: "We booked an Innova for our family temple trip. The driver knew all the stops and waited patiently at every temple. A very comfortable journey.",
    rating: 5,
  },
  {
    name: "Anitha Reddy",
    trip: "Local taxi in Khammam",
    text: "Safe and polite driver, which matters a lot when travelling with children. Booking on WhatsApp took less than two minutes.",
    rating: 5,
  },
  {
    name: "Venkatesh Goud",
    trip: "Wedding cars in Khammam",
    text: "Three decorated cars for our wedding, all on time and looking spotless. The team handled the whole day's schedule without any confusion.",
    rating: 5,
  },
];

export const faqs = [
  {
    q: "How is the fare calculated for outstation trips?",
    a: "Outstation trips are billed per kilometre from Khammam and back, with a minimum distance per day. The exact per-km rate depends on the vehicle you choose. Call or WhatsApp us with your destination and dates and we will confirm the full fare in writing before the trip — fuel is included, and there are no hidden charges.",
  },
  {
    q: "What is driver bata, and is it included in the fare?",
    a: "Driver bata is the driver's daily allowance for food and stay on multi-day trips. It is charged separately from the fare and is not included in the quoted per-km rate. We always tell you the bata amount upfront when you book, so the total cost is clear before you travel.",
  },
  {
    q: "Are tolls and parking charges included?",
    a: "No. Toll tax, state permit charges and parking fees are extra and are paid at actuals during the trip. The driver keeps the receipts and shows them to you, so you only pay what was actually spent.",
  },
  {
    q: "Is there a night driving charge?",
    a: "For trips that run late at night or start very early in the morning, a small night charge may apply, depending on the vehicle and the timings. We confirm this when you book — it is never added silently to the bill.",
  },
  {
    q: "Do I need to pay an advance to confirm my booking?",
    a: "A small advance confirms your booking, especially for airport drops, weddings and long outstation trips. The balance is paid at the end of the trip. We share the booking confirmation on WhatsApp once the advance is received.",
  },
  {
    q: "What is the cancellation policy?",
    a: "You can cancel a booking by calling or messaging us. Cancellations made well in advance are refunded as per the policy on our cancellation page; for same-day cancellations a small charge may apply because the car and driver were already reserved for you.",
  },
  {
    q: "How does per-km outstation billing work?",
    a: "The meter starts at Khammam when the car leaves for your trip and ends when it returns to Khammam. You pay the per-km rate for the total distance travelled, subject to a minimum km per day. One-way drops are quoted as a fixed fare instead — ask us for the best option for your route.",
  },
  {
    q: "Can I book a car for a few hours inside Khammam?",
    a: "Yes. For local use we offer hourly and half-day packages with a fixed km allowance — ideal for shopping, hospital visits, functions and local sightseeing. Extra kilometres beyond the package are billed per km.",
  },
];
