export type DestinationCategory = "Temples" | "Hill Stations" | "Heritage" | "Beaches" | "Nature";

export type Destination = {
  id: string;
  name: string;
  region: string;
  category: DestinationCategory;
  image: string;
  fallbackImage: string;
};

// All destination cards now point to locally stored HD photographs in
// public/images/destinations/hd/. The downloader in scripts/ populates this
// folder before `npm run dev` or `npm run build`. You can replace any image
// by keeping the same filename in this folder; the website layout is unchanged.
const HD = "/images/destinations/hd";
const localHd = (file: string) => `${HD}/${file}.jpg`;
const fallback = (file: string) => `/images/destinations/${file}.webp`;

type DestinationSeed = Omit<Destination, "image" | "fallbackImage"> & {
  hdFile: string;
  fallbackFile?: string;
};

function destination(seed: DestinationSeed): Destination {
  return {
    id: seed.id,
    name: seed.name,
    region: seed.region,
    category: seed.category,
    image: localHd(seed.hdFile),
    fallbackImage: fallback(seed.fallbackFile ?? seed.id),
  };
}

export const ROUTE_DESTINATIONS: Destination[] = [
  destination({ id: "tirumala", name: "Tirumala", region: "Tirupati, Andhra Pradesh", category: "Temples", hdFile: "tirumala" }),
  destination({ id: "srikalahasti", name: "Srikalahasti", region: "Andhra Pradesh", category: "Temples", hdFile: "srikalahasti" }),
  destination({ id: "kanipakam", name: "Kanipakam", region: "Chittoor, Andhra Pradesh", category: "Temples", hdFile: "kanipakam" }),
  destination({ id: "tiruchanur", name: "Tiruchanur", region: "Tirupati, Andhra Pradesh", category: "Temples", hdFile: "tiruchanur" }),
  destination({ id: "srinivasa-mangapuram", name: "Srinivasa Mangapuram", region: "Tirupati, Andhra Pradesh", category: "Temples", hdFile: "srinivasa-mangapuram" }),
  destination({ id: "govindaraja", name: "Govindaraja Swamy Temple", region: "Tirupati, Andhra Pradesh", category: "Temples", hdFile: "govindaraja" }),
  destination({ id: "chandragiri", name: "Chandragiri", region: "Tirupati district, Andhra Pradesh", category: "Heritage", hdFile: "chandragiri" }),
  destination({ id: "vellore", name: "Vellore Golden Temple", region: "Vellore, Tamil Nadu", category: "Temples", hdFile: "vellore-golden-temple" }),
  destination({ id: "chennai", name: "Chennai", region: "Tamil Nadu", category: "Heritage", hdFile: "chennai" }),
  destination({ id: "bangalore", name: "Bangalore", region: "Karnataka", category: "Heritage", hdFile: "bangalore" }),
  destination({ id: "kanchipuram", name: "Kanchipuram", region: "Tamil Nadu", category: "Temples", hdFile: "kanchipuram" }),
  destination({ id: "mysore", name: "Mysore", region: "Karnataka", category: "Heritage", hdFile: "mysore" }),
  destination({ id: "pondicherry", name: "Pondicherry", region: "Puducherry", category: "Beaches", hdFile: "pondicherry" }),
  destination({ id: "rameswaram", name: "Rameswaram", region: "Tamil Nadu", category: "Temples", hdFile: "rameswaram" }),
  destination({ id: "madurai", name: "Madurai", region: "Tamil Nadu", category: "Temples", hdFile: "madurai" }),
  destination({ id: "ooty", name: "Ooty", region: "Tamil Nadu", category: "Hill Stations", hdFile: "ooty" }),
  destination({ id: "kodaikanal", name: "Kodaikanal", region: "Tamil Nadu", category: "Hill Stations", hdFile: "kodaikanal" }),
  destination({ id: "munnar", name: "Munnar", region: "Kerala", category: "Hill Stations", hdFile: "munnar" }),
  destination({ id: "coorg", name: "Coorg", region: "Karnataka", category: "Nature", hdFile: "coorg" }),
  destination({ id: "hampi", name: "Hampi", region: "Karnataka", category: "Heritage", hdFile: "hampi" }),
];

export const GALLERY_DESTINATIONS: Destination[] = [
  destination({ id: "tirupati-balaji", name: "Tirupati Balaji", region: "Andhra Pradesh", category: "Temples", hdFile: "tirumala", fallbackFile: "tirupati-balaji" }),
  destination({ id: "rameswaram-gallery", name: "Rameswaram", region: "Tamil Nadu", category: "Temples", hdFile: "rameswaram", fallbackFile: "rameswaram-gallery" }),
  destination({ id: "kashi-vishwanath", name: "Kashi Vishwanath", region: "Uttar Pradesh", category: "Temples", hdFile: "kashi-vishwanath" }),
  destination({ id: "ooty-gallery", name: "Ooty", region: "Tamil Nadu", category: "Hill Stations", hdFile: "ooty", fallbackFile: "ooty-gallery" }),
  destination({ id: "munnar-gallery", name: "Munnar", region: "Kerala", category: "Hill Stations", hdFile: "munnar", fallbackFile: "munnar-gallery" }),
  destination({ id: "goa-gallery", name: "Goa", region: "Goa", category: "Beaches", hdFile: "goa" }),
  destination({ id: "jaipur-gallery", name: "Jaipur", region: "Rajasthan", category: "Heritage", hdFile: "jaipur" }),
  destination({ id: "hampi-gallery", name: "Hampi", region: "Karnataka", category: "Heritage", hdFile: "hampi", fallbackFile: "hampi-gallery" }),
  destination({ id: "tirumala-gallery", name: "Tirumala", region: "Andhra Pradesh", category: "Temples", hdFile: "tirumala", fallbackFile: "tirumala-gallery" }),
  destination({ id: "srikalahasti-gallery", name: "Srikalahasti", region: "Andhra Pradesh", category: "Temples", hdFile: "srikalahasti", fallbackFile: "srikalahasti-gallery" }),
  destination({ id: "kanipakam-gallery", name: "Kanipakam", region: "Andhra Pradesh", category: "Temples", hdFile: "kanipakam", fallbackFile: "kanipakam-gallery" }),
  destination({ id: "vellore-gallery", name: "Vellore Golden Temple", region: "Tamil Nadu", category: "Temples", hdFile: "vellore-golden-temple", fallbackFile: "vellore-gallery" }),
  destination({ id: "meghalaya", name: "Shillong", region: "Meghalaya", category: "Nature", hdFile: "shillong" }),
  destination({ id: "darjeeling", name: "Darjeeling", region: "West Bengal", category: "Hill Stations", hdFile: "darjeeling" }),
  destination({ id: "shimla", name: "Shimla", region: "Himachal Pradesh", category: "Hill Stations", hdFile: "shimla" }),
  destination({ id: "manali", name: "Manali", region: "Himachal Pradesh", category: "Hill Stations", hdFile: "manali" }),
  destination({ id: "kodaikanal-gallery", name: "Kodaikanal", region: "Tamil Nadu", category: "Hill Stations", hdFile: "kodaikanal", fallbackFile: "kodaikanal-gallery" }),
  destination({ id: "coorg-gallery", name: "Coorg", region: "Karnataka", category: "Nature", hdFile: "coorg", fallbackFile: "coorg-gallery" }),
  destination({ id: "araku", name: "Araku Valley", region: "Andhra Pradesh", category: "Nature", hdFile: "araku" }),
  destination({ id: "kerala-backwaters", name: "Kerala Backwaters", region: "Kerala", category: "Nature", hdFile: "kerala-backwaters" }),
  destination({ id: "pondicherry-gallery", name: "Pondicherry", region: "Puducherry", category: "Beaches", hdFile: "pondicherry", fallbackFile: "pondicherry-gallery" }),
  destination({ id: "mahabalipuram", name: "Mahabalipuram", region: "Tamil Nadu", category: "Heritage", hdFile: "mahabalipuram" }),
  destination({ id: "mysore-palace", name: "Mysore Palace", region: "Karnataka", category: "Heritage", hdFile: "mysore", fallbackFile: "mysore-palace" }),
  destination({ id: "ajanta", name: "Ajanta Caves", region: "Maharashtra", category: "Heritage", hdFile: "ajanta" }),
  destination({ id: "madurai-gallery", name: "Madurai Meenakshi Temple", region: "Tamil Nadu", category: "Temples", hdFile: "madurai", fallbackFile: "madurai-gallery" }),
  destination({ id: "golden-temple", name: "Golden Temple", region: "Punjab", category: "Temples", hdFile: "golden-temple" }),
  destination({ id: "jagannath", name: "Jagannath Temple", region: "Odisha", category: "Temples", hdFile: "jagannath" }),
  destination({ id: "rishikesh", name: "Rishikesh", region: "Uttarakhand", category: "Nature", hdFile: "rishikesh" }),
  destination({ id: "andaman", name: "Andaman Islands", region: "Andaman & Nicobar", category: "Beaches", hdFile: "andaman" }),
  destination({ id: "konark", name: "Konark Sun Temple", region: "Odisha", category: "Heritage", hdFile: "konark" }),
];
