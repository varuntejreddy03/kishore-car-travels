import {
  Briefcase,
  Clock,
  Heart,
  Landmark,
  MapPin,
  Plane,
  Route,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  included: string[];
  bestFor: string;
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "local-taxi-khammam",
    title: "Local Taxi in Khammam",
    short: "Hourly and full-day cabs anywhere in Khammam town.",
    description:
      "Need a car for a few hours in Khammam? Our local taxis cover hospital visits, shopping, school runs, functions and sightseeing around town. Choose a simple hourly package with a fixed kilometre allowance, and pay per km only if you go beyond it. A local driver who knows every lane in Khammam picks you up at your doorstep, on time.",
    icon: MapPin,
    image:
      "https://images.pexels.com/photos/14178831/pexels-photo-14178831.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Yellow taxi driving through a city street",
    included: [
      "Doorstep pickup and drop anywhere in Khammam",
      "Hourly and half-day packages with km allowance",
      "Clean, air-conditioned cars",
      "Local driver who knows the town well",
      "Waiting time included in the package",
    ],
    bestFor: "Hospital visits, shopping, functions and local sightseeing in Khammam.",
    faqs: [
      {
        q: "What are the local hourly packages?",
        a: "We offer 4-hour and 8-hour packages with a fixed kilometre allowance. Extra kilometres are billed per km. Share your plan on WhatsApp and we will suggest the package that works out cheapest for you.",
      },
      {
        q: "Can the driver wait while I finish my work?",
        a: "Yes. Waiting time is included in the hourly package, so the car stays with you until your work is done.",
      },
      {
        q: "Do you pick up from villages around Khammam?",
        a: "Yes, we serve nearby villages and mandals around Khammam. A small extra charge may apply depending on the distance from town.",
      },
    ],
  },
  {
    slug: "outstation-trips",
    title: "Outstation Trips",
    short: "One-way and round-trip cabs from Khammam to anywhere.",
    description:
      "Planning a trip out of Khammam? We run one-way drops and round trips to Hyderabad, Vijayawada, Warangal, Tirupati, Srisailam and anywhere else in Telangana and Andhra Pradesh. The fare is quoted upfront on WhatsApp, the car is clean and well-maintained, and the driver stays with you for the whole trip. Round trips work out cheaper when you are coming back the same day or after a stay.",
    icon: Route,
    image:
      "https://images.pexels.com/photos/15804640/pexels-photo-15804640.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "White SUV on a winding mountain highway",
    included: [
      "One-way drops and round trips",
      "Per-km billing with a daily minimum",
      "Fuel included in the quoted fare",
      "Experienced outstation drivers",
      "Same driver for the whole trip",
      "Help planning halts and sightseeing",
    ],
    bestFor: "Family holidays, weekend trips and one-way drops out of Khammam.",
    faqs: [
      {
        q: "Is a one-way drop cheaper than a round trip?",
        a: "For a single journey, a one-way drop is usually the cheapest option because you pay a fixed fare for that route. A round trip works out better when you need the car for the return journey too.",
      },
      {
        q: "How is the per-km fare calculated?",
        a: "Outstation trips are billed per km from Khammam and back, with a minimum km per day. Tolls, parking and driver bata are extra at actuals, and we confirm all of it before you travel.",
      },
      {
        q: "Can we stop at places on the way?",
        a: "Yes. Short halts for food, rest and photos are part of the trip. For longer sightseeing stops, tell us your plan while booking so we can plan the day properly.",
      },
    ],
  },
  {
    slug: "airport-pickup-drop",
    title: "Airport Pickup & Drop",
    short: "On-time airport transfers to Hyderabad RGIA and Vijayawada.",
    description:
      "Never miss a flight because of a late cab. Our airport service covers Hyderabad Rajiv Gandhi International Airport (RGIA) and Vijayawada Gannavaram Airport, at any hour of the day or night. We track your flight timing, reach your home early, and wait at the airport with your name board on arrival. Fixed fares are confirmed on WhatsApp before the trip, so there is no haggling at 3 in the morning.",
    icon: Plane,
    image:
      "https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Airport terminal and airplane at sunset",
    included: [
      "Hyderabad RGIA and Vijayawada airport transfers",
      "24/7 service, including early-morning and late-night flights",
      "Fixed fare confirmed before the trip",
      "Flight tracking for arrival pickups",
      "Extra space for luggage",
    ],
    bestFor: "Early-morning departures, late-night arrivals and family airport trips.",
    faqs: [
      {
        q: "How early should I book an airport drop?",
        a: "Book at least a day in advance for early-morning flights so we can reserve the car and driver. For urgent bookings, call us — if a car is free, we will arrange it.",
      },
      {
        q: "What if my flight is delayed?",
        a: "Share your flight number when you book. We track the arrival time and adjust the pickup, so you are not charged extra for a delay that is not your fault.",
      },
      {
        q: "Is the airport fare fixed?",
        a: "Yes. Airport drops are quoted as a fixed fare for the route and vehicle. Tolls and parking at the airport are extra at actuals.",
      },
    ],
  },
  {
    slug: "temple-pilgrimage-trips",
    title: "Temple & Pilgrimage Trips",
    short: "Comfortable temple tours for families and groups.",
    description:
      "Khammam is close to some of the most loved temples in Telangana — Bhadrachalam, Yadagirigutta, Srisailam and Tirupati. Our pilgrimage trips are planned around darshan timings, with patient drivers who know the temple towns, the parking areas and the best halts on the way. Travel with your family in a clean car, take your time at each temple, and leave the driving to us.",
    icon: Landmark,
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Yadadri_Temple_on_the_hilltop.jpg/1280px-Yadadri_Temple_on_the_hilltop.jpg",
    imageAlt: "Yadadri temple in Telangana illuminated at dusk",
    included: [
      "Trips to Bhadrachalam, Yadagirigutta, Srisailam and Tirupati",
      "Drivers who know temple-town routes and parking",
      "Flexible halts at temples and food stops",
      "Innova and Tempo Traveller for large families",
      "Multi-day trip planning on request",
    ],
    bestFor: "Family temple visits, festival trips and multi-day pilgrimages.",
    faqs: [
      {
        q: "Can we visit two temples in one trip?",
        a: "Yes, many families combine temples on one route. Tell us which temples you want to visit and we will plan the route and the halts for you.",
      },
      {
        q: "Do you arrange multi-day pilgrimage trips?",
        a: "Yes. For trips like Tirupati or Srisailam we plan multi-day itineraries with stays. Driver bata and your stay are charged separately and confirmed upfront.",
      },
      {
        q: "Is there space for elderly passengers?",
        a: "Yes. Innova and Ertiga cars have comfortable seating and easy entry for elderly passengers. Tell us while booking and we will choose the right car.",
      },
    ],
  },
  {
    slug: "wedding-function-cars",
    title: "Wedding & Function Cars",
    short: "Decorated cars for weddings and family functions.",
    description:
      "Make the big day smooth with cars that arrive on time and look the part. We provide decorated cars for the bride and groom, guest pickup and drop, and full-day cars for the family through the wedding. Multiple cars can be booked together, and one coordinator from our side keeps the schedule on track so nobody is left waiting.",
    icon: Heart,
    image:
      "https://images.pexels.com/photos/27950917/pexels-photo-27950917.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "White wedding car decorated with flowers",
    included: [
      "Decorated cars for the bride and groom",
      "Guest pickup and drop across venues",
      "Multiple cars booked together",
      "Full-day cars for the family",
      "A coordinator to manage the schedule",
    ],
    bestFor: "Weddings, engagements, receptions and family functions.",
    faqs: [
      {
        q: "How many cars can we book for a wedding?",
        a: "As many as you need — from one decorated car to a fleet for guests. Book early during wedding season so the cars you want are available.",
      },
      {
        q: "Is car decoration included?",
        a: "Basic flower decoration for the wedding car can be arranged. Tell us what you would like while booking and we will confirm the cost.",
      },
      {
        q: "Can the cars run between the venue and the hotel all day?",
        a: "Yes. Full-day wedding bookings cover repeated trips between venues, hotels and the function hall as per your schedule.",
      },
    ],
  },
  {
    slug: "corporate-employee-travel",
    title: "Corporate / Employee Travel",
    short: "Reliable daily travel for offices and staff.",
    description:
      "Offices, schools and businesses in Khammam trust us for daily employee pickups, client visits and outstation business travel. We offer monthly billing, fixed routes and timings, and a single point of contact for all your bookings. Clean cars, punctual drivers and a proper bill at the end of the month — travel taken care of, without chasing cabs every day.",
    icon: Briefcase,
    image:
      "https://images.pexels.com/photos/8425386/pexels-photo-8425386.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Businessman stepping out of a premium sedan at an office",
    included: [
      "Daily employee pickup and drop routes",
      "Monthly billing with a proper invoice",
      "Fixed timings and regular drivers",
      "Cars for client visits and outstation work",
      "One point of contact for all bookings",
    ],
    bestFor: "Offices, schools, hospitals and businesses needing regular staff travel.",
    faqs: [
      {
        q: "Do you offer monthly contracts?",
        a: "Yes. For regular daily routes we offer monthly contracts with fixed timings and monthly billing. Call us to discuss your routes and headcount.",
      },
      {
        q: "Can we get a GST invoice?",
        a: "Yes, we provide a proper bill for corporate bookings. Share your company and GST details when you book.",
      },
      {
        q: "What if an employee's timing changes?",
        a: "Timings can be adjusted with advance notice. For daily routes, share the updated schedule with us and we will plan the pickup accordingly.",
      },
    ],
  },
  {
    slug: "tempo-traveller-groups",
    title: "Tempo Traveller for Groups",
    short: "12-seater travel for groups, tours and functions.",
    description:
      "Travelling with a big family or a group of friends? Our 12-seater Tempo Traveller keeps everyone together in one comfortable vehicle, with room for luggage and space to stretch on long drives. It is the right choice for temple tours, picnics, weddings and outstation trips where a car is simply too small.",
    icon: Users,
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Force_Traveller%2C_Leh-Manali_Highway.jpg/1280px-Force_Traveller%2C_Leh-Manali_Highway.jpg",
    imageAlt: "White Force Traveller tempo van on a highway",
    included: [
      "12 comfortable seats with luggage space",
      "Air-conditioned coach",
      "Ideal for temple tours and picnics",
      "Experienced Tempo Traveller drivers",
      "Push-back seats for long journeys",
    ],
    bestFor: "Large families, group tours, weddings and picnics.",
    faqs: [
      {
        q: "How many people can the Tempo Traveller carry?",
        a: "It seats 12 passengers comfortably, plus the driver. Luggage goes in the dedicated space at the back.",
      },
      {
        q: "Is the Tempo Traveller air-conditioned?",
        a: "Yes, it is fully air-conditioned, which matters on long summer drives.",
      },
      {
        q: "How far in advance should we book?",
        a: "For weekends, festivals and wedding season, book at least a week in advance — we have limited Tempo Travellers and they get booked early.",
      },
    ],
  },
  {
    slug: "driver-hourly-rental",
    title: "Driver-only / Hourly Rental",
    short: "Hire a driver for your own car, by the hour or day.",
    description:
      "Already have a car but need a driver? Our experienced drivers can drive your car for a few hours or a full day — for outstation trips, functions, or simply when you do not feel like driving. The driver is punctual, knows the routes around Khammam and beyond, and treats your car with care.",
    icon: Clock,
    image:
      "https://images.pexels.com/photos/35865314/pexels-photo-35865314.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Driver at the steering wheel seen from the rear seat",
    included: [
      "Experienced, verified drivers",
      "Hourly, half-day and full-day hire",
      "Outstation trips in your own car",
      "Drivers who know Khammam routes well",
      "Simple per-day charges, confirmed upfront",
    ],
    bestFor: "Anyone who owns a car but needs a trusted driver for a trip or a function.",
    faqs: [
      {
        q: "How is a driver-only booking charged?",
        a: "Driver hire is charged per day (or per hour for short local work), plus driver bata for outstation trips. The rate is confirmed before the trip.",
      },
      {
        q: "Do you provide a driver at short notice?",
        a: "If a driver is free, yes. For early-morning or outstation trips, booking a day in advance is safer.",
      },
      {
        q: "Will the driver stay for the whole trip?",
        a: "Yes. The same driver stays with you for the full booking, including the return journey.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
