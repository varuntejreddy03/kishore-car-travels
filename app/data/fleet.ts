export type Vehicle = {
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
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
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Suzuki_Dzire_1.2_GLX_2022_%2853379552217%29.jpg/1280px-Suzuki_Dzire_1.2_GLX_2022_%2853379552217%29.jpg",
    imageAlt: "Blue Suzuki Dzire compact sedan",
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
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/2019_Suzuki_Ertiga_GL%2C_West_Surabaya.jpg/1280px-2019_Suzuki_Ertiga_GL%2C_West_Surabaya.jpg",
    imageAlt: "Silver Suzuki Ertiga seven-seater",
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
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/2017_Toyota_Kijang_Innova_2.4_V_wagon_%28GUN142R%3B_01-12-2019%29%2C_South_Tangerang.jpg/1280px-2017_Toyota_Kijang_Innova_2.4_V_wagon_%28GUN142R%3B_01-12-2019%29%2C_South_Tangerang.jpg",
    imageAlt: "White Toyota Innova class MPV",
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
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Force_Traveller_Luxury.jpg/1280px-Force_Traveller_Luxury.jpg",
    imageAlt: "White Force Traveller tempo van",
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
