export type RouteItem = {
  slug: string;
  from: string;
  to: string;
  title: string;
  distanceKm?: number;
  timeHrs?: string;
  highlights: string[];
  stops: { name: string; note: string }[];
  fares: { vehicle: string; fare?: number }[];
  image: string;
  imageAlt: string;
  faqs: { q: string; a: string }[];
};

export const routes: RouteItem[] = [
  {
    slug: "khammam-to-hyderabad",
    from: "Khammam",
    to: "Hyderabad",
    title: "Khammam to Hyderabad",
    // TODO: verify distance and fare with client
    distanceKm: 200,
    timeHrs: "4 hrs",
    highlights: [
      "The most-booked route from Khammam",
      "Smooth highway via Suryapet",
      "One-way drops and round trips available",
      "Cars for every group size",
    ],
    stops: [
      { name: "Suryapet", note: "A good halt for food and a short break." },
      { name: "Choutuppal", note: "Last refreshment stop before the city." },
      { name: "LB Nagar", note: "Entry point into Hyderabad city." },
      { name: "Your destination", note: "Doorstep drop anywhere in Hyderabad." },
    ],
    fares: [
      // TODO: verify distance and fare with client
      { vehicle: "Sedan", fare: 2800 },
      { vehicle: "SUV", fare: 3500 },
      { vehicle: "Innova", fare: 4500 },
      { vehicle: "Tempo Traveller", fare: 6500 },
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Iconic_Charminar_in_Hyderabad%2C_India.jpg/1280px-Iconic_Charminar_in_Hyderabad%2C_India.jpg",
    imageAlt: "Charminar in Hyderabad with crowds in front",
    faqs: [
      {
        q: "What is the fare for Khammam to Hyderabad?",
        a: "Fares depend on the vehicle — Sedan, SUV, Innova or Tempo Traveller. The fare shown is a starting estimate; message us on WhatsApp for the exact fare for your date.",
      },
      {
        q: "How long does the trip take?",
        a: "About 4 hours by road, depending on traffic and halts. Early-morning starts are usually the fastest.",
      },
      {
        q: "Is this a one-way or round-trip fare?",
        a: "The starting fare is for a one-way drop. For a round trip on the same day, ask us for a combined quote — it usually works out cheaper.",
      },
    ],
  },
  {
    slug: "khammam-to-hyderabad-airport",
    from: "Khammam",
    to: "Hyderabad Airport (RGIA)",
    title: "Khammam to Hyderabad Airport",
    // TODO: verify distance and fare with client
    distanceKm: 225,
    timeHrs: "4.5 hrs",
    highlights: [
      "Direct drop to RGIA departures",
      "Early-morning and late-night service",
      "Flight tracking for arrival pickups",
      "Fixed fare confirmed before the trip",
    ],
    stops: [
      { name: "Suryapet", note: "Quick halt for food on the way." },
      { name: "Outer Ring Road", note: "Fast entry towards the airport." },
      { name: "RGIA Airport", note: "Drop at departures, pickup at arrivals." },
    ],
    fares: [
      // TODO: verify distance and fare with client
      { vehicle: "Sedan", fare: 3200 },
      { vehicle: "SUV", fare: 4000 },
      { vehicle: "Innova", fare: 5000 },
      { vehicle: "Tempo Traveller", fare: 7000 },
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/RGIA_26112021_2.jpg/1280px-RGIA_26112021_2.jpg",
    imageAlt: "Rajiv Gandhi International Airport terminal, Hyderabad",
    faqs: [
      {
        q: "How early should I leave for an early-morning flight?",
        a: "Leave at least 5 hours before departure — about 4.5 hours on the road plus airport check-in time. We will suggest the right pickup time when you book.",
      },
      {
        q: "Do you wait if my flight is delayed?",
        a: "Yes. Share your flight number and we track the arrival time, so the driver reaches the airport when your flight lands.",
      },
      {
        q: "Is parking at the airport included?",
        a: "No, airport parking is extra at actuals. The drop fare is fixed; only parking and tolls are added.",
      },
    ],
  },
  {
    slug: "khammam-to-vijayawada",
    from: "Khammam",
    to: "Vijayawada",
    title: "Khammam to Vijayawada",
    // TODO: verify distance and fare with client
    distanceKm: 110,
    timeHrs: "2.5 hrs",
    highlights: [
      "Short, easy drive from Khammam",
      "Popular for Kanaka Durga temple visits",
      "Good road via the highway",
      "Same-day return is easy",
    ],
    stops: [
      { name: "Madhira", note: "A short halt on the way." },
      { name: "Nandigama", note: "Refreshment stop before Vijayawada." },
      { name: "Kanaka Durga Temple", note: "The city's most-visited temple." },
      { name: "Your destination", note: "Doorstep drop anywhere in Vijayawada." },
    ],
    fares: [
      // TODO: verify distance and fare with client
      { vehicle: "Sedan", fare: 1800 },
      { vehicle: "SUV", fare: 2200 },
      { vehicle: "Innova", fare: 2800 },
      { vehicle: "Tempo Traveller", fare: 4200 },
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Indrakeeladri_and_Prakasam_Barrage_from_Tadepalli_%2802%29.jpg/1280px-Indrakeeladri_and_Prakasam_Barrage_from_Tadepalli_%2802%29.jpg",
    imageAlt: "Prakasam Barrage across the Krishna river at Vijayawada",
    faqs: [
      {
        q: "Can we do Vijayawada and return the same day?",
        a: "Yes, easily. The drive is about 2.5 hours each way, so a same-day return with a temple visit and lunch is very comfortable.",
      },
      {
        q: "Is Vijayawada airport pickup available?",
        a: "Yes, we do pickups and drops at Vijayawada Gannavaram Airport as well. Mention the airport when you book.",
      },
      {
        q: "What is the fare for a same-day round trip?",
        a: "Round-trip fares are quoted per km with a daily minimum. Message us with your plan and we will share the full quote.",
      },
    ],
  },
  {
    slug: "khammam-to-bhadrachalam",
    from: "Khammam",
    to: "Bhadrachalam",
    title: "Khammam to Bhadrachalam",
    // TODO: verify distance and fare with client
    distanceKm: 120,
    timeHrs: "3 hrs",
    highlights: [
      "Sri Rama Temple — the most-loved pilgrimage from Khammam",
      "Scenic drive along the Godavari",
      "Same-day darshan trip is possible",
      "Innova and Tempo Traveller for large families",
    ],
    stops: [
      { name: "Kothagudem", note: "Halt for food and fuel on the way." },
      { name: "Bhadrachalam town", note: "Temple town on the Godavari river." },
      { name: "Sri Rama Temple", note: "Darshan and prasadam." },
      { name: "Parnasala (optional)", note: "A short detour for the Ramayana site." },
    ],
    fares: [
      // TODO: verify distance and fare with client
      { vehicle: "Sedan", fare: 2000 },
      { vehicle: "SUV", fare: 2500 },
      { vehicle: "Innova", fare: 3200 },
      { vehicle: "Tempo Traveller", fare: 4800 },
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/A_view_of_Sree_Seetha_Ramachandraswamy_temple_from_a_nearby_hotel.jpg/1280px-A_view_of_Sree_Seetha_Ramachandraswamy_temple_from_a_nearby_hotel.jpg",
    imageAlt: "Sri Seetha Ramachandraswamy Temple at Bhadrachalam",
    faqs: [
      {
        q: "Can we visit Bhadrachalam and return the same day?",
        a: "Yes. Leave early in the morning, have darshan, and return by evening. Festival days are busier, so start even earlier.",
      },
      {
        q: "Is Parnasala included in the trip?",
        a: "Parnasala is a short detour from Bhadrachalam and can be added. Tell us while booking so we plan the time.",
      },
      {
        q: "Which vehicle is best for a family temple trip?",
        a: "For 4–5 people a Sedan or Ertiga is enough. For 6–7 people, or elderly passengers, an Innova is more comfortable.",
      },
    ],
  },
  {
    slug: "khammam-to-warangal",
    from: "Khammam",
    to: "Warangal",
    title: "Khammam to Warangal",
    // TODO: verify distance and fare with client
    distanceKm: 120,
    timeHrs: "2.5 hrs",
    highlights: [
      "Historic Kakatiya city, close to Khammam",
      "Warangal Fort and Thousand Pillar Temple",
      "Good road, easy same-day trip",
      "Popular for family outings",
    ],
    stops: [
      { name: "Warangal Fort", note: "The historic Kakatiya fort." },
      { name: "Thousand Pillar Temple", note: "Famous temple in Hanamkonda." },
      { name: "Bhadrakali Temple", note: "Lakeside temple visit." },
      { name: "Your destination", note: "Doorstep drop anywhere in Warangal." },
    ],
    fares: [
      // TODO: verify distance and fare with client
      { vehicle: "Sedan", fare: 1900 },
      { vehicle: "SUV", fare: 2400 },
      { vehicle: "Innova", fare: 3000 },
      { vehicle: "Tempo Traveller", fare: 4500 },
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Ornate_Panels_of_Lions_and_Elephants_Warangal_Fort.jpg/1280px-Ornate_Panels_of_Lions_and_Elephants_Warangal_Fort.jpg",
    imageAlt: "Carved stone panels at Warangal Fort",
    faqs: [
      {
        q: "Can we cover Warangal's main sights in one day?",
        a: "Yes. The fort, Thousand Pillar Temple and Bhadrakali Temple can all be covered in a relaxed one-day trip from Khammam.",
      },
      {
        q: "Is this route good for a family picnic?",
        a: "Yes, Warangal's lakes and parks make it a good family outing. A Tempo Traveller works well for larger groups.",
      },
      {
        q: "What is the fare for a Warangal round trip?",
        a: "Round trips are billed per km with a daily minimum. Message us with your plan for the exact quote.",
      },
    ],
  },
  {
    slug: "khammam-to-suryapet",
    from: "Khammam",
    to: "Suryapet",
    title: "Khammam to Suryapet",
    // TODO: verify distance and fare with client
    distanceKm: 90,
    timeHrs: "2 hrs",
    highlights: [
      "Quick drive on the Hyderabad highway",
      "Popular halt on the way to Hyderabad",
      "Same-day return is easy",
      "Good for family visits and functions",
    ],
    stops: [
      { name: "Suryapet town", note: "Main town on the highway." },
      { name: "Musi River bridge", note: "A scenic crossing on the edge of town." },
      { name: "Your destination", note: "Doorstep drop anywhere in Suryapet." },
    ],
    fares: [
      // TODO: verify distance and fare with client
      { vehicle: "Sedan", fare: 1500 },
      { vehicle: "SUV", fare: 1900 },
      { vehicle: "Innova", fare: 2400 },
      { vehicle: "Tempo Traveller", fare: 3600 },
    ],
    image:
      "https://images.pexels.com/photos/33029445/pexels-photo-33029445/free-photo-of-scenic-aerial-view-of-a-busy-highway.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Aerial view of a multi-lane highway through green countryside",
    faqs: [
      {
        q: "How long does Khammam to Suryapet take?",
        a: "About 2 hours by road on the Hyderabad highway, depending on traffic.",
      },
      {
        q: "Can I book a one-way drop to Suryapet?",
        a: "Yes, one-way drops are available at a fixed fare. Round trips are quoted per km.",
      },
      {
        q: "Do you run this route at night?",
        a: "Yes, we are available 24/7. Night trips are charged with a small night charge, confirmed while booking.",
      },
    ],
  },
  {
    slug: "khammam-to-kothagudem",
    from: "Khammam",
    to: "Kothagudem",
    title: "Khammam to Kothagudem",
    // TODO: verify distance and fare with client
    distanceKm: 70,
    timeHrs: "1.5 hrs",
    highlights: [
      "The shortest popular route from Khammam",
      "Gateway to Bhadrachalam and Kinnerasani",
      "Good for work visits and family trips",
      "Easy same-day return",
    ],
    stops: [
      { name: "Kothagudem town", note: "Coal town and commercial centre." },
      { name: "Kinnerasani (optional)", note: "Scenic detour for nature lovers." },
      { name: "Your destination", note: "Doorstep drop anywhere in Kothagudem." },
    ],
    fares: [
      // TODO: verify distance and fare with client
      { vehicle: "Sedan", fare: 1200 },
      { vehicle: "SUV", fare: 1500 },
      { vehicle: "Innova", fare: 2000 },
      { vehicle: "Tempo Traveller", fare: 3000 },
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Dummugudem_Barrage_on_Godavari_Khammam_District.jpg/1280px-Dummugudem_Barrage_on_Godavari_Khammam_District.jpg",
    imageAlt: "Barrage on the Godavari river in the Kothagudem region",
    faqs: [
      {
        q: "How long does Khammam to Kothagudem take?",
        a: "About 1.5 hours by road. It is one of the shortest outstation routes from Khammam.",
      },
      {
        q: "Can we combine Kothagudem with Kinnerasani?",
        a: "Yes. Kinnerasani is a short detour from Kothagudem and makes a good half-day outing. Tell us while booking.",
      },
      {
        q: "Is a Sedan enough for this route?",
        a: "Yes, for 4 passengers a Sedan is comfortable and the most economical choice.",
      },
    ],
  },
];

export function getRoute(slug: string): RouteItem | undefined {
  return routes.find((route) => route.slug === slug);
}
