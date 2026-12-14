export type TripPackage = {
  slug: string;
  title: string;
  duration: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  itinerary: { day: string; title: string; detail: string }[];
  inclusions: string[];
  exclusions: string[];
};

export const packages: TripPackage[] = [
  {
    slug: "bhadrachalam-sri-rama-temple",
    title: "Bhadrachalam Sri Rama Temple",
    duration: "1 Day",
    highlights: [
      "Darshan at the famous Sri Rama Temple",
      "Scenic drive along the Godavari river",
      "Optional visit to Parnasala",
      "Comfortable same-day return to Khammam",
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Sri_sita_rama_temple_bhadrachalam_goupuram_view.jpg/1280px-Sri_sita_rama_temple_bhadrachalam_goupuram_view.jpg",
    imageAlt: "Golden gopuram of Sri Sita Ramachandra Swamy Temple, Bhadrachalam",
    itinerary: [
      {
        day: "Day 1",
        title: "Khammam to Bhadrachalam",
        detail:
          "Early-morning pickup from your home in Khammam and a relaxed drive to Bhadrachalam via Kothagudem, with a breakfast halt on the way.",
      },
      {
        day: "Day 1",
        title: "Sri Rama Temple darshan",
        detail:
          "Darshan at the Sri Rama Temple, time for prasadam and a walk along the Godavari riverfront.",
      },
      {
        day: "Day 1",
        title: "Parnasala and return",
        detail:
          "Optional visit to Parnasala, lunch in Bhadrachalam town, and the drive back to Khammam by evening.",
      },
    ],
    inclusions: [
      "Clean AC car with an experienced driver",
      "Doorstep pickup and drop in Khammam",
      "Fuel for the trip",
      "Sightseeing as per the itinerary",
      "Flexible halts for food and rest",
    ],
    exclusions: [
      "Temple darshan tickets",
      "Food, stay and personal expenses",
    ],
  },
  {
    slug: "papikondalu",
    title: "Papikondalu",
    duration: "2 Days / 1 Night",
    highlights: [
      "Boat ride through the Papikondalu hills on the Godavari",
      "Lush green valleys and river views",
      "Overnight stay near the river",
      "A memorable family boat journey",
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Papikondalu_03.jpg/1280px-Papikondalu_03.jpg",
    imageAlt: "Sunset over Papikondalu hills across the Godavari river",
    itinerary: [
      {
        day: "Day 1",
        title: "Khammam to the Godavari",
        detail:
          "Morning pickup in Khammam and drive to the Papikondalu boarding point, with halts on the way.",
      },
      {
        day: "Day 1",
        title: "Boat ride into the hills",
        detail:
          "Board the boat and cruise through the Papikondalu hills, with lunch served on board and stops at scenic points.",
      },
      {
        day: "Day 2",
        title: "Return to Khammam",
        detail:
          "After breakfast, complete the boat journey, visit nearby viewpoints, and drive back to Khammam by evening.",
      },
    ],
    inclusions: [
      "Clean AC car with an experienced driver",
      "Doorstep pickup and drop in Khammam",
      "Fuel for the trip",
      "Boat ride coordination and trip planning",
      "Flexible halts for food and rest",
    ],
    exclusions: [
      "Boat tickets and stay",
      "Food and personal expenses",
    ],
  },
  {
    slug: "kinnerasani",
    title: "Kinnerasani",
    duration: "1 Day",
    highlights: [
      "Kinnerasani Dam and wildlife sanctuary",
      "Green forests and calm backwaters",
      "Easy drive from Khammam via Kothagudem",
      "A relaxed family picnic outing",
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Kinnarsani_Dam_08.JPG/1280px-Kinnarsani_Dam_08.JPG",
    imageAlt: "Kinnerasani Dam spillway releasing water",
    itinerary: [
      {
        day: "Day 1",
        title: "Khammam to Kinnerasani",
        detail:
          "Morning pickup in Khammam and a short drive to Kinnerasani via Kothagudem.",
      },
      {
        day: "Day 1",
        title: "Dam and sanctuary",
        detail:
          "Visit the Kinnerasani Dam, enjoy the views and the greenery, and spend time at the sanctuary viewpoints.",
      },
      {
        day: "Day 1",
        title: "Return to Khammam",
        detail:
          "Lunch on the way back and an easy return to Khammam by evening.",
      },
    ],
    inclusions: [
      "Clean AC car with an experienced driver",
      "Doorstep pickup and drop in Khammam",
      "Fuel for the trip",
      "Sightseeing as per the itinerary",
      "Flexible halts for food and rest",
    ],
    exclusions: [
      "Sanctuary entry tickets",
      "Food and personal expenses",
    ],
  },
  {
    slug: "vijayawada-kanaka-durga",
    title: "Vijayawada Kanaka Durga",
    duration: "1 Day",
    highlights: [
      "Darshan at Kanaka Durga Temple",
      "Prakasam Barrage and Krishna river views",
      "Comfortable same-day trip from Khammam",
      "City sightseeing on request",
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/KANAKADURGA_TEMPLE_VIJAYAWADA_AP_-_panoramio.jpg/1280px-KANAKADURGA_TEMPLE_VIJAYAWADA_AP_-_panoramio.jpg",
    imageAlt: "Gopuram of Kanaka Durga Temple, Vijayawada",
    itinerary: [
      {
        day: "Day 1",
        title: "Khammam to Vijayawada",
        detail:
          "Early-morning pickup in Khammam and a 2.5-hour drive to Vijayawada.",
      },
      {
        day: "Day 1",
        title: "Kanaka Durga Temple darshan",
        detail:
          "Darshan at the Kanaka Durga Temple on Indrakeeladri hill, followed by a visit to Prakasam Barrage.",
      },
      {
        day: "Day 1",
        title: "Return to Khammam",
        detail:
          "Lunch in the city, optional Undavalli Caves visit if time permits, and the drive back to Khammam by evening.",
      },
    ],
    inclusions: [
      "Clean AC car with an experienced driver",
      "Doorstep pickup and drop in Khammam",
      "Fuel for the trip",
      "Sightseeing as per the itinerary",
      "Flexible halts for food and rest",
    ],
    exclusions: [
      "Temple darshan tickets",
      "Food and personal expenses",
    ],
  },
  {
    slug: "tirupati",
    title: "Tirupati",
    duration: "2 Days / 1 Night",
    highlights: [
      "Darshan at Sri Venkateswara Temple, Tirumala",
      "Planned around darshan timings",
      "Comfortable multi-day trip with stays",
      "Innova and Tempo Traveller for large families",
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Tirumala_090615.jpg/1280px-Tirumala_090615.jpg",
    imageAlt: "Tirumala Venkateswara Temple with green hills behind",
    itinerary: [
      {
        day: "Day 1",
        title: "Khammam to Tirupati",
        detail:
          "Early-morning pickup in Khammam and the drive to Tirupati, with food halts on the way and check-in at your stay.",
      },
      {
        day: "Day 1",
        title: "Tirumala darshan",
        detail:
          "Drive up to Tirumala for darshan at the Sri Venkateswara Temple, with time for prasadam.",
      },
      {
        day: "Day 2",
        title: "Local temples and return",
        detail:
          "Visit Padmavathi Temple and other local temples in the morning, then drive back to Khammam, reaching by night.",
      },
    ],
    inclusions: [
      "Clean AC car with an experienced driver",
      "Doorstep pickup and drop in Khammam",
      "Fuel for the trip",
      "Multi-day trip planning around darshan timings",
      "Flexible halts for food and rest",
    ],
    exclusions: [
      "Darshan tickets, stay and food",
      "Personal expenses",
    ],
  },
  {
    slug: "srisailam",
    title: "Srisailam",
    duration: "2 Days / 1 Night",
    highlights: [
      "Darshan at Mallikarjuna Jyotirlinga temple",
      "Scenic ghat drive through the Nallamala forest",
      "Srisailam Dam and reservoir views",
      "A peaceful hill-temple getaway",
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Srisailam_Entrance_Gopuram.jpg/1280px-Srisailam_Entrance_Gopuram.jpg",
    imageAlt: "Entrance gopuram of Srisailam Mallikarjuna Temple",
    itinerary: [
      {
        day: "Day 1",
        title: "Khammam to Srisailam",
        detail:
          "Morning pickup in Khammam and the drive to Srisailam through the Nallamala forest ghat road, with halts on the way.",
      },
      {
        day: "Day 1",
        title: "Temple darshan",
        detail:
          "Darshan at the Mallikarjuna Temple, followed by an evening visit to the Srisailam Dam viewpoint.",
      },
      {
        day: "Day 2",
        title: "Sightseeing and return",
        detail:
          "Morning visit to nearby viewpoints and the reservoir, then the drive back to Khammam by evening.",
      },
    ],
    inclusions: [
      "Clean AC car with an experienced driver",
      "Doorstep pickup and drop in Khammam",
      "Fuel for the trip",
      "Multi-day trip planning",
      "Flexible halts for food and rest",
    ],
    exclusions: [
      "Darshan tickets, stay and food",
      "Personal expenses",
    ],
  },
  {
    slug: "yadagirigutta",
    title: "Yadagirigutta",
    duration: "1 Day",
    highlights: [
      "Darshan at Sri Lakshmi Narasimha Swamy Temple",
      "The newly rebuilt temple town",
      "Easy same-day trip from Khammam",
      "Good for family temple visits",
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Yadadri_Temple_on_the_hilltop.jpg/1280px-Yadadri_Temple_on_the_hilltop.jpg",
    imageAlt: "Yadadri Lakshmi Narasimha Temple illuminated at twilight",
    itinerary: [
      {
        day: "Day 1",
        title: "Khammam to Yadagirigutta",
        detail:
          "Early-morning pickup in Khammam and the drive to Yadagirigutta via Suryapet.",
      },
      {
        day: "Day 1",
        title: "Temple darshan",
        detail:
          "Darshan at the Sri Lakshmi Narasimha Swamy Temple and time to see the rebuilt temple complex.",
      },
      {
        day: "Day 1",
        title: "Return to Khammam",
        detail:
          "Lunch on the way back and an easy return to Khammam by evening.",
      },
    ],
    inclusions: [
      "Clean AC car with an experienced driver",
      "Doorstep pickup and drop in Khammam",
      "Fuel for the trip",
      "Sightseeing as per the itinerary",
      "Flexible halts for food and rest",
    ],
    exclusions: [
      "Temple darshan tickets",
      "Food and personal expenses",
    ],
  },
];

export function getPackage(slug: string): TripPackage | undefined {
  return packages.find((tripPackage) => tripPackage.slug === slug);
}
