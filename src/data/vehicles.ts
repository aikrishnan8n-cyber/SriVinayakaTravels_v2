export type Vehicle = {
  id: string;
  name: string;
  seating: string;
  ratePerKm: number;
  minimumKmPerDay: number;
  image: string;
  fallbackImage: string;
  imageAlt: string;
  enquiryName: string;
};

export const VEHICLES: Vehicle[] = [
  {
    id: "innova-crysta",
    name: "Toyota Innova Crysta",
    seating: "7 + 1",
    ratePerKm: 23,
    minimumKmPerDay: 300,
    image: "/images/vehicle-innova-crysta.webp",
    fallbackImage: "/images/vehicle-innova-crysta.webp",
    imageAlt: "Silver Toyota Innova Crysta, photographed from the front side",
    enquiryName: "Innova Crysta",
  },
  {
    id: "innova",
    name: "Toyota Innova",
    seating: "7 + 1",
    ratePerKm: 20,
    minimumKmPerDay: 300,
    image: "/images/vehicle-innova.webp",
    fallbackImage: "/images/vehicle-innova.webp",
    imageAlt: "White standard Toyota Innova KUN40, not an Innova Crysta",
    enquiryName: "Innova",
  },
  {
    id: "etios",
    name: "Toyota Etios",
    seating: "4 + 1",
    ratePerKm: 16,
    minimumKmPerDay: 300,
    image: "/images/vehicle-etios.webp",
    fallbackImage: "/images/vehicle-etios.webp",
    imageAlt: "Toyota Etios sedan, photographed from the front side",
    enquiryName: "Etios",
  },
  {
    id: "dzire",
    name: "Maruti Suzuki Dzire",
    seating: "To be confirmed",
    ratePerKm: 16,
    minimumKmPerDay: 300,
    image: "/images/vehicle-dzire.webp",
    fallbackImage: "/images/vehicle-dzire.webp",
    imageAlt: "White Maruti Suzuki Dzire sedan, photographed from the rear side",
    enquiryName: "Dzire",
  },
];
