export type ServiceItem = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

export const SERVICES: ServiceItem[] = [
  {
    id: "one-way",
    icon: "arrow-up-right",
    title: "One-Way Cab Service",
    description: "Private cab enquiries for a single-destination journey.",
  },
  {
    id: "round-trip",
    icon: "repeat",
    title: "Round-Trip Cab Service",
    description: "Plan your onward journey and return travel together.",
  },
  {
    id: "airport",
    icon: "plane",
    title: "Airport Transfers",
    description: "Enquire about convenient airport pickup and drop-off.",
  },
  {
    id: "outstation",
    icon: "road",
    title: "Outstation Travel",
    description: "Private travel enquiries between cities and destinations.",
  },
  {
    id: "local",
    icon: "clock",
    title: "Local Hourly Rentals",
    description: "Discuss local travel requirements and rental duration.",
  },
  {
    id: "pilgrimage",
    icon: "temple",
    title: "Pilgrimage Tours",
    description: "Plan visits to temples and important spiritual places.",
  },
  {
    id: "holiday",
    icon: "mountain",
    title: "Holiday & Sightseeing Tours",
    description: "Explore scenic destinations and sightseeing routes.",
  },
];
