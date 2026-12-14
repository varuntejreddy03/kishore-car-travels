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

// TODO: verify with client — testimonials are placeholders.
export const testimonials = [
  {
    name: "Ramesh Kumar",
    trip: "Khammam to Hyderabad Airport",
    text: "The driver reached on time, the car was clean and cool, and the booking was confirmed clearly on the phone. No last-minute surprises at all.",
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
    q: "How do I book a car for an outstation trip?",
    a: "Call or WhatsApp us with your destination, dates and group size. We will suggest the right vehicle and confirm your booking in writing before the trip.",
  },
  {
    q: "Which vehicles can I choose from?",
    a: "Sedan for small families, SUV (Ertiga) for families of six, Innova / Innova Crysta for extra comfort, and a 12-seater Tempo Traveller for groups. Tell us your group size and we will help you pick.",
  },
  {
    q: "Can you plan halts and sightseeing on the way?",
    a: "Yes. Short halts for food, rest and photos are part of the trip. For longer sightseeing stops, tell us your plan while booking so we can plan the day properly.",
  },
  {
    q: "Do you run trips late at night or early in the morning?",
    a: "Yes, we are available 24/7 — including early-morning airport drops and late-night arrivals. Share your timing while booking and the driver will reach your door on time.",
  },
  {
    q: "How do I confirm my booking?",
    a: "Once you share your trip details on call or WhatsApp, we confirm the vehicle and pickup time and share the booking confirmation with you on WhatsApp.",
  },
  {
    q: "What is the cancellation policy?",
    a: "You can cancel a booking by calling or messaging us. Please see our cancellation page for the details, and tell us as early as you can so we can release the car and driver.",
  },
  {
    q: "Can I book a one-way drop?",
    a: "Yes, one-way drops and round trips are both available on our popular routes. Tell us where you are going and we will arrange the right car.",
  },
  {
    q: "Can I book a car for a few hours inside Khammam?",
    a: "Yes. For local use we offer hourly and half-day bookings — ideal for shopping, hospital visits, functions and local sightseeing. The car and driver stay with you for the booking.",
  },
];
