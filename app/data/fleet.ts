export type Vehicle = {
  slug: string;
  name: string;
  image: string;
  seats: string;
  bags: string;
  ac: boolean;
  bestFor: string;
  perKm?: number;
  startingPrice?: number;
  features: string[];
};

export const vehicles: Vehicle[] = [
  {
    slug: "sedan",
    name: "Sedan (Dzire / Etios)",
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=800&auto=format&fit=crop",
    seats: "4+1",
    bags: "2 large bags",
    ac: true,
    bestFor: "Small families, airport drops and budget outstation trips.",
    // TODO: verify with client — per-km fare is a placeholder.
    perKm: 11,
    features: [
      "Air conditioning",
      "Comfortable boot space",
      "Ideal for 4 passengers",
      "Fuel-efficient for long drives",
    ],
  },
  {
    slug: "suv",
    name: "SUV (Ertiga)",
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=800&auto=format&fit=crop",
    seats: "6+1",
    bags: "3 large bags",
    ac: true,
    bestFor: "Families of 6, temple trips and luggage-heavy journeys.",
    // TODO: verify with client — per-km fare is a placeholder.
    perKm: 14,
    features: [
      "Air conditioning",
      "Extra legroom in all rows",
      "Room for 6 passengers",
      "Good ground clearance",
    ],
  },
  {
    slug: "innova",
    name: "Innova / Innova Crysta",
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=800&auto=format&fit=crop",
    seats: "7+1",
    bags: "4 large bags",
    ac: true,
    bestFor: "Large families, long outstation trips and premium comfort.",
    // TODO: verify with client — per-km fare is a placeholder.
    perKm: 18,
    features: [
      "Air conditioning with rear vents",
      "Captain seats in select cars",
      "Smooth ride on long drives",
      "Ample luggage space",
    ],
  },
  {
    slug: "tempo-traveller",
    name: "Tempo Traveller",
    // TODO: replace with client photos
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=800&auto=format&fit=crop",
    seats: "12",
    bags: "12 bags",
    ac: true,
    bestFor: "Group tours, weddings and picnics with 12 travellers.",
    features: [
      "Air conditioning",
      "Push-back seats",
      "Dedicated luggage space",
      "One vehicle for the whole group",
    ],
  },
];

export function getVehicle(slug: string): Vehicle | undefined {
  return vehicles.find((vehicle) => vehicle.slug === slug);
}
